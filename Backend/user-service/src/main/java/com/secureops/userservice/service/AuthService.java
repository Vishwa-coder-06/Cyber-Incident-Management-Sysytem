package com.secureops.userservice.service;

import java.time.LocalDateTime;
import java.util.Collections;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.google.api.client.googleapis.auth.oauth2.GoogleIdToken;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdTokenVerifier;
import com.google.api.client.http.javanet.NetHttpTransport;
import com.google.api.client.json.gson.GsonFactory;
import com.secureops.userservice.client.AuditServiceClient;
import com.secureops.userservice.dto.LoginRequest;
import com.secureops.userservice.dto.LoginResponse;
import com.secureops.userservice.entity.User;
import com.secureops.userservice.repository.UserRepository;
import com.secureops.userservice.security.JwtUtil;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final AuditServiceClient auditServiceClient;

    @Value("${google.oauth.client-id:}")
    private String googleClientId;

    public AuthService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder,
                       JwtUtil jwtUtil,
                       AuditServiceClient auditServiceClient) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
        this.auditServiceClient = auditServiceClient;
    }

    public LoginResponse login(LoginRequest request) {
        if (request.getEmail() == null || request.getEmail().isBlank()
                || request.getPassword() == null || request.getPassword().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Email and password are required.");
        }

        String normalizedEmail = request.getEmail().trim().toLowerCase();

        User user = userRepository.findByEmailIgnoreCase(normalizedEmail)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password."));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password.");
        }

        ensureActiveAccount(user);

        String token = jwtUtil.generateToken(user.getEmail(), user.getRole());

        auditServiceClient.logEvent(
                user.getUserId(),
                "USER_LOGIN",
                "User " + user.getEmail() + " (" + user.getRole() + ") logged in",
                "LOGIN");

        return new LoginResponse(
                token,
                user.getRole(),
                (user.getFirstName() + " " + user.getLastName()).trim(),
                "Login Successful"
        );
    }

    public LoginResponse googleLogin(String idTokenString) {
        if (googleClientId == null || googleClientId.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "Google Sign-In is not configured on the server."
            );
        }

        if (idTokenString == null || idTokenString.isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Google ID token is required.");
        }

        GoogleIdToken.Payload payload;
        try {
            GoogleIdTokenVerifier verifier = new GoogleIdTokenVerifier.Builder(
                    new NetHttpTransport(),
                    GsonFactory.getDefaultInstance()
            )
                    .setAudience(Collections.singletonList(googleClientId.trim()))
                    .build();

            GoogleIdToken idToken = verifier.verify(idTokenString);
            if (idToken == null) {
                throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Google authentication could not be completed.");
            }
            payload = idToken.getPayload();
        } catch (ResponseStatusException ex) {
            throw ex;
        } catch (Exception ex) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Google authentication could not be completed.");
        }

        Boolean emailVerified = payload.getEmailVerified();
        String rawEmail = payload.getEmail();
        if (rawEmail == null || rawEmail.isBlank() || (emailVerified != null && !emailVerified)) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Google account email is not verified.");
        }

        String normalizedEmail = rawEmail.trim().toLowerCase();

        User user = userRepository.findByEmailIgnoreCase(normalizedEmail).orElseGet(() -> {
            String givenName = (String) payload.get("given_name");
            String familyName = (String) payload.get("family_name");
            String fullName = (String) payload.get("name");

            String firstName = (givenName != null && !givenName.isBlank())
                    ? givenName.trim()
                    : (fullName != null && !fullName.isBlank() ? fullName.trim().split("\\s+")[0] : "Google");
            String lastName = (familyName != null && !familyName.isBlank())
                    ? familyName.trim()
                    : "User";

            User newUser = new User();
            newUser.setFirstName(firstName.length() > 50 ? firstName.substring(0, 50) : firstName);
            newUser.setLastName(lastName.length() > 50 ? lastName.substring(0, 50) : lastName);
            newUser.setEmail(normalizedEmail);
            newUser.setPassword(passwordEncoder.encode(UUID.randomUUID().toString()));
            newUser.setRole("REPORTER");
            newUser.setStatus("ACTIVE");
            newUser.setCreatedAt(LocalDateTime.now());
            return userRepository.save(newUser);
        });

        ensureActiveAccount(user);

        String token = jwtUtil.generateToken(user.getEmail(), user.getRole());

        auditServiceClient.logEvent(
                user.getUserId(),
                "GOOGLE_LOGIN",
                "User " + user.getEmail() + " (" + user.getRole() + ") signed in via Google",
                "LOGIN");

        return new LoginResponse(
                token,
                user.getRole(),
                (user.getFirstName() + " " + user.getLastName()).trim(),
                "Login Successful"
        );
    }

    private void ensureActiveAccount(User user) {
        String status = user.getStatus();
        if (status != null && !"ACTIVE".equalsIgnoreCase(status.trim())) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Your account is disabled. Please contact an administrator."
            );
        }
    }
}
