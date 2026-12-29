package com.secureops.userservice.client;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import com.secureops.userservice.security.JwtUtil;

@Component
public class AuditServiceClient {

    private final RestClient restClient;
    private final JwtUtil jwtUtil;

    public AuditServiceClient(
            @Value("${audit.service.url:http://localhost:8087}") String auditServiceUrl,
            JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
        this.restClient = RestClient.builder()
                .baseUrl(auditServiceUrl)
                .build();
    }

    public void logEvent(Long userId, String action, String description, String type) {
        try {
            Map<String, Object> payload = new HashMap<>();
            payload.put("userId", userId != null ? userId : 0L);
            payload.put("action", action);
            payload.put("description", description);
            payload.put("type", type);
            payload.put("createdAt", LocalDateTime.now().toString());

            String systemToken = jwtUtil.generateToken("system@secureops.com", "ADMIN");

            restClient.post()
                    .uri("/api/audits")
                    .contentType(MediaType.APPLICATION_JSON)
                    .header("Authorization", "Bearer " + systemToken)
                    .body(payload)
                    .retrieve()
                    .toBodilessEntity();
        } catch (Exception ignored) {
            // Non-blocking audit emission
        }
    }
}
