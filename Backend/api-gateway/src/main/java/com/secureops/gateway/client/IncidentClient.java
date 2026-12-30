package com.secureops.gateway.client;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

import com.secureops.gateway.dto.IncidentSummary;

@Component
public class IncidentClient {

    private final WebClient webClient;

    public IncidentClient(
            WebClient.Builder webClientBuilder,
            @Value("${incident.service.url:http://localhost:8082}") String incidentServiceUrl) {
        this.webClient = webClientBuilder
                .baseUrl(incidentServiceUrl)
                .build();
    }

    public IncidentSummary getIncidentById(Long incidentId) {

        return webClient
                .get()
                .uri("/api/incidents/{id}", incidentId)
                .retrieve()
                .bodyToMono(IncidentSummary.class)
                .block();
    }

    public Long getActiveIncidentCount(
            Long analystId,
            String token) {

        return webClient
                .get()
                .uri(
                    "/api/incidents/analyst/{analystId}/active-count",
                    analystId
                )
                .header(
                    HttpHeaders.AUTHORIZATION,
                    token
                )
                .retrieve()
                .bodyToMono(Long.class)
                .block();
    }
}