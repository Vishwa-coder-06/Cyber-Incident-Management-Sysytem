package com.secureops.userservice.service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;
import java.util.regex.Pattern;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import com.secureops.common.dto.UserResponse;
import com.secureops.userservice.dto.AdminUserRequest;
import com.secureops.userservice.dto.RegisterRequest;
import com.secureops.userservice.dto.RegisterResponse;
import com.secureops.userservice.dto.UserDashboardResponse;
import com.secureops.userservice.entity.User;
import com.secureops.userservice.repository.UserRepository;

@Service
public class UserService {

    private static final Set<String> VALID_ROLES = Set.of("ADMIN", "MANAGER", "ANALYST", "REPORTER");
    private static final Set<String> VALID_STATUSES = Set.of("ACTIVE", "DISABLED", "INACTIVE");
    private static final Pattern EMAIL_PATTERN = Pattern.compile("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$");

    private final UserRepository userRepository;    
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;

    }
    
    public RegisterResponse registerUser(RegisterRequest request) {
        if (request == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Registration details are required.");
        }

        String firstName = request.getFirstName() != null ? request.getFirstName().trim() : "";
        String lastName = request.getLastName() != null ? request.getLastName().trim() : "";
        String email = request.getEmail() != null ? request.getEmail().trim().toLowerCase() : "";
        String password = request.getPassword() != null ? request.getPassword() : "";

        if (firstName.isBlank() || lastName.isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "First name and last name are required.");
        }
        if (email.isBlank() || !EMAIL_PATTERN.matcher(email).matches()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Please enter a valid email address.");
        }
        if (password.length() < 8) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Password must be at least 8 characters long.");
        }
        if (userRepository.findByEmailIgnoreCase(email).isPresent()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "An account with this email already exists.");
        }

        User user = new User();

        user.setFirstName(firstName);
        user.setLastName(lastName);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(password));
        // Public registration always assigns default REPORTER role — never privileged roles
        user.setRole("REPORTER");
        user.setDepartment(request.getDepartment() != null ? request.getDepartment().trim() : null);
        user.setPhone(request.getPhone() != null ? request.getPhone().trim() : null);

        user.setStatus("ACTIVE");
        user.setCreatedAt(LocalDateTime.now());

        User savedUser = userRepository.save(user);

        return new RegisterResponse(
                savedUser.getUserId(),
                savedUser.getFirstName() + " " + savedUser.getLastName(),
                savedUser.getEmail(),
                savedUser.getRole(),
                "User Registered Successfully"
        );
    }

    public User createUserByAdmin(AdminUserRequest request) {
        if (request == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "User details are required.");
        }

        String firstName = request.getFirstName() != null ? request.getFirstName().trim() : "";
        String lastName = request.getLastName() != null ? request.getLastName().trim() : "";
        String email = request.getEmail() != null ? request.getEmail().trim().toLowerCase() : "";
        String password = request.getPassword() != null ? request.getPassword() : "";
        String role = request.getRole() != null ? request.getRole().trim().toUpperCase() : "ANALYST";
        String status = request.getStatus() != null && !request.getStatus().isBlank()
                ? request.getStatus().trim().toUpperCase()
                : "ACTIVE";

        if (firstName.isBlank() || lastName.isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "First name and last name are required.");
        }
        if (email.isBlank() || !EMAIL_PATTERN.matcher(email).matches()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Please enter a valid email address.");
        }
        if (password.length() < 6) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Password must be at least 6 characters long.");
        }
        if (!VALID_ROLES.contains(role)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid role. Supported roles: ADMIN, MANAGER, ANALYST, REPORTER.");
        }
        if (!VALID_STATUSES.contains(status)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid status. Supported statuses: ACTIVE, DISABLED, INACTIVE.");
        }
        if (userRepository.findByEmailIgnoreCase(email).isPresent()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "An account with this email already exists.");
        }

        User user = new User();
        user.setFirstName(firstName);
        user.setLastName(lastName);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(password));
        user.setRole(role);
        user.setDepartment(request.getDepartment() != null ? request.getDepartment().trim() : null);
        user.setPhone(request.getPhone() != null ? request.getPhone().trim() : null);
        user.setStatus(status);
        user.setCreatedAt(LocalDateTime.now());

        return userRepository.save(user);
    }

    public User updateUserByAdmin(Long id, AdminUserRequest request) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "The requested user could not be found."));

        if (request == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Update details are required.");
        }

        if (request.getFirstName() != null) {
            String firstName = request.getFirstName().trim();
            if (firstName.isBlank()) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "First name cannot be empty.");
            }
            user.setFirstName(firstName);
        }

        if (request.getLastName() != null) {
            String lastName = request.getLastName().trim();
            if (lastName.isBlank()) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Last name cannot be empty.");
            }
            user.setLastName(lastName);
        }

        if (request.getEmail() != null && !request.getEmail().isBlank()) {
            String email = request.getEmail().trim().toLowerCase();
            if (!EMAIL_PATTERN.matcher(email).matches()) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Please enter a valid email address.");
            }
            userRepository.findByEmailIgnoreCase(email).ifPresent(existing -> {
                if (!existing.getUserId().equals(id)) {
                    throw new ResponseStatusException(HttpStatus.CONFLICT, "An account with this email already exists.");
                }
            });
            user.setEmail(email);
        }

        if (request.getPassword() != null && !request.getPassword().isBlank()) {
            if (request.getPassword().length() < 6) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Password must be at least 6 characters long.");
            }
            user.setPassword(passwordEncoder.encode(request.getPassword()));
        }

        if (request.getRole() != null && !request.getRole().isBlank()) {
            String role = request.getRole().trim().toUpperCase();
            if (!VALID_ROLES.contains(role)) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid role. Supported roles: ADMIN, MANAGER, ANALYST, REPORTER.");
            }
            user.setRole(role);
        }

        if (request.getDepartment() != null) {
            user.setDepartment(request.getDepartment().trim());
        }

        if (request.getPhone() != null) {
            user.setPhone(request.getPhone().trim());
        }

        if (request.getStatus() != null && !request.getStatus().isBlank()) {
            String status = request.getStatus().trim().toUpperCase();
            if (!VALID_STATUSES.contains(status)) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid status. Supported statuses: ACTIVE, DISABLED, INACTIVE.");
            }
            user.setStatus(status);
        }

        return userRepository.save(user);
    }

    public User updateUserStatusByAdmin(Long id, String status) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "The requested user could not be found."));
        String normalizedStatus = status != null ? status.trim().toUpperCase() : "";
        if (!VALID_STATUSES.contains(normalizedStatus)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid status. Supported statuses: ACTIVE, DISABLED, INACTIVE.");
        }
        user.setStatus(normalizedStatus);
        return userRepository.save(user);
    }

    public List<User> getUsersFiltered(String role, String status) {
        return userRepository.findAll().stream()
                .filter(u -> role == null || role.isBlank() || role.equalsIgnoreCase(u.getRole()))
                .filter(u -> status == null || status.isBlank() || status.equalsIgnoreCase(u.getStatus()))
                .toList();
    }
    
    
    // Get All Users

    public List<User> getAllUsers() {

        return userRepository.findAll();
    }

    // Get User By ID

    public User getUserById(Long id) {

        return userRepository.findById(id).orElse(null);
    }

    // Update User

    public User updateUser(Long id, User updatedUser) {

        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "The requested user could not be found."));

        if (updatedUser.getFirstName() != null && !updatedUser.getFirstName().isBlank()) {
            user.setFirstName(updatedUser.getFirstName().trim());
        }
        if (updatedUser.getLastName() != null && !updatedUser.getLastName().isBlank()) {
            user.setLastName(updatedUser.getLastName().trim());
        }
        if (updatedUser.getEmail() != null && !updatedUser.getEmail().isBlank()) {
            user.setEmail(updatedUser.getEmail().trim().toLowerCase());
        }
        if (updatedUser.getPassword() != null && !updatedUser.getPassword().isBlank()) {
            user.setPassword(passwordEncoder.encode(updatedUser.getPassword()));
        }
        if (updatedUser.getRole() != null && !updatedUser.getRole().isBlank()) {
            user.setRole(updatedUser.getRole().trim().toUpperCase());
        }
        if (updatedUser.getDepartment() != null) {
            user.setDepartment(updatedUser.getDepartment().trim());
        }
        if (updatedUser.getPhone() != null) {
            user.setPhone(updatedUser.getPhone().trim());
        }
        if (updatedUser.getStatus() != null && !updatedUser.getStatus().isBlank()) {
            user.setStatus(updatedUser.getStatus().trim().toUpperCase());
        }

        return userRepository.save(user);
    }

    // Delete User

    public void deleteUser(Long id) {

        userRepository.deleteById(id);
    }
    
    public UserResponse getUserByEmail(String email) {

        User user = userRepository.findByEmail(email)
                .orElse(null);

        if(user == null){
            return null;
        }

        return new UserResponse(

                user.getUserId(),
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                user.getRole()

        );

    }
    public UserResponse getUserResponseById(Long id){

        User user = userRepository.findById(id).orElse(null);

        if(user == null){
            return null;
        }

        return new UserResponse(

                user.getUserId(),
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                user.getRole()

        );

    }
    
    public UserDashboardResponse getDashboardData() {

        long total = userRepository.count();

        long active =
                userRepository.countByStatus("ACTIVE");

        long analysts =
                userRepository.countByRole("ANALYST");

        long managers =
                userRepository.countByRole("MANAGER");

        long admins =
                userRepository.countByRole("ADMIN");

        return new UserDashboardResponse(
                total,
                active,
                analysts,
                managers,
                admins
        );
    }
    
    public List<User> getUsersByRole(String role) {

        return userRepository.findByRoleIgnoreCase(role);
    }
    
    public String uploadProfilePhoto(
            String email,
            MultipartFile file)
            throws IOException {

        User user =
                userRepository
                        .findByEmail(email)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "User Not Found"));

        if (file.isEmpty()) {
            throw new RuntimeException("Please select an image file.");
        }

        if (file.getSize() > 5 * 1024 * 1024) {
            throw new RuntimeException("File size exceeds 5MB limit.");
        }

        String contentType = file.getContentType();
        if (contentType != null && !contentType.startsWith("image/")) {
            throw new RuntimeException("Only image files (JPEG, PNG, WEBP) are allowed.");
        }

        String originalName = file.getOriginalFilename();
        String extension = ".jpg";

        if (originalName != null && originalName.contains(".")) {
            extension = originalName.substring(originalName.lastIndexOf(".")).toLowerCase();
        }

        if (!List.of(".jpg", ".jpeg", ".png", ".webp", ".gif").contains(extension)) {
            throw new RuntimeException("Invalid image format. Allowed formats: JPG, PNG, WEBP, GIF.");
        }

        String fileName = user.getUserId() + extension;
        Path uploadPath = Paths.get("uploads/profiles");
        Files.createDirectories(uploadPath);

        Path filePath = uploadPath.resolve(fileName);
        Files.write(filePath, file.getBytes());

        user.setProfilePhoto(fileName);
        userRepository.save(user);

        return fileName;
    }

    public ResponseEntity<byte[]> getProfilePhoto(String email) throws IOException {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User Not Found"));
        return servePhotoFile(user.getProfilePhoto());
    }

    public ResponseEntity<byte[]> getProfilePhotoByUserId(Long userId) throws IOException {
        User user = userRepository.findById(userId).orElse(null);
        if (user == null || user.getProfilePhoto() == null) {
            return ResponseEntity.notFound().build();
        }
        return servePhotoFile(user.getProfilePhoto());
    }

    private ResponseEntity<byte[]> servePhotoFile(String photoFileName) throws IOException {
        if (photoFileName == null || photoFileName.isBlank()) {
            return ResponseEntity.notFound().build();
        }

        Path path = Paths.get("uploads/profiles").resolve(photoFileName);
        if (!Files.exists(path)) {
            return ResponseEntity.notFound().build();
        }

        byte[] image = Files.readAllBytes(path);
        String contentType = Files.probeContentType(path);

        return ResponseEntity.ok()
                .header("Content-Type", contentType != null ? contentType : "image/jpeg")
                .body(image);
    }
    
    public User getMyProfile(String email) {

        return userRepository
                .findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException(
                                "User Not Found"));
    }
    
    public User updateMyProfile(
            String email,
            User updatedUser) {

        User user =
                userRepository
                        .findByEmail(email)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "User Not Found"));

        user.setFirstName(
                updatedUser.getFirstName());

        user.setLastName(
                updatedUser.getLastName());

        user.setDepartment(
                updatedUser.getDepartment());

        return userRepository.save(user);
    }
    
    public void changePassword(
            String email,
            com.secureops.userservice.dto.ChangePasswordRequest request) {

        User user =
                userRepository
                        .findByEmail(email)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "User Not Found"));

        if (request.getCurrentPassword() == null ||
                !passwordEncoder.matches(request.getCurrentPassword(), user.getPassword())) {

            throw new RuntimeException("Current password is incorrect");
        }

        if (request.getNewPassword() == null || request.getNewPassword().length() < 4) {

            throw new RuntimeException("New password must be at least 4 characters long");
        }

        user.setPassword(
                passwordEncoder.encode(request.getNewPassword()));

        userRepository.save(user);
    }

    public List<User> searchUsers(String keyword) {

        return userRepository
                .findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCaseOrEmailContainingIgnoreCase(
                        keyword,
                        keyword,
                        keyword);
    }
}