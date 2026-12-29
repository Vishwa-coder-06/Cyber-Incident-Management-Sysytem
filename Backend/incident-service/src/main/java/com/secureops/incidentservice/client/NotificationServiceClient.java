package com.secureops.incidentservice.client;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import com.secureops.incidentservice.security.JwtUtil;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@Component
public class NotificationServiceClient {

    private final RestClient restClient;
    private final JwtUtil jwtUtil;

    public NotificationServiceClient(
            @Value("${notification.service.url:http://localhost:8084}") String notificationServiceUrl,
            JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
        this.restClient = RestClient.builder()
                .baseUrl(notificationServiceUrl)
                .build();
    }

    public void sendNotification(Long userId, String title, String message, String type) {
        if (userId == null) return;
        try {
            Map<String, Object> payload = new HashMap<>();
            payload.put("userId", userId);
            payload.put("title", title);
            payload.put("message", message);
            payload.put("type", type != null ? type : "INFO");
            payload.put("status", "UNREAD");

            String systemToken = jwtUtil.generateToken("system@secureops.com", "ADMIN");

            restClient.post()
                    .uri("/api/notifications")
                    .contentType(MediaType.APPLICATION_JSON)
                    .header("Authorization", "Bearer " + systemToken)
                    .body(payload)
                    .retrieve()
                    .toBodilessEntity();
        } catch (Exception e) {
            log.warn("[NOTIFICATION-CLIENT] Non-blocking notification failed for user {}: {}", userId, e.getMessage());
        }
    }
}
