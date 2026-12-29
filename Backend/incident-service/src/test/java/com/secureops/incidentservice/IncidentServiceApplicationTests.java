package com.secureops.incidentservice;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import com.secureops.incidentservice.repository.IncidentRepository;
import com.secureops.incidentservice.security.JwtUtil;

@SpringBootTest
@AutoConfigureMockMvc
class IncidentServiceApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private IncidentRepository incidentRepository;

    @Autowired
    private JwtUtil jwtUtil;

    @Test
    void contextLoads() {
    }

    @Test
    void testIncidentEndpoints() throws Exception {
        String token = jwtUtil.generateToken("analyst@secureops.com", "ANALYST");
        String[] endpoints = {
            "/api/incidents",
            "/api/incidents/dashboard",
            "/api/incidents/dashboard/trend",
            "/api/incidents/manager/open-count",
            "/api/incidents/manager/resolved-today",
            "/api/incidents/manager/unassigned",
            "/api/incidents/manager/queue",
            "/api/incidents/reports",
            "/api/incidents/reports/incidents-this-month",
            "/api/incidents/reports/severity/critical",
            "/api/incidents/reports/top-systems",
            "/api/incidents/analyst/1/active-count"
        };

        for (String ep : endpoints) {
            MvcResult res = mockMvc.perform(get(ep).header("Authorization", "Bearer " + token)).andReturn();
            int status = res.getResponse().getStatus();
            if (status >= 400) {
                throw new AssertionError("Endpoint " + ep + " failed with status " + status + ": " + res.getResponse().getContentAsString());
            }
        }

        var all = incidentRepository.findAll();
        incidentRepository.findReporterIncidents(1L, null, null, null);
        incidentRepository.findAnalystIncidents(1L, null, null);
        if (!all.isEmpty()) {
            Long id = all.get(0).getIncidentId();
            for (String ep : new String[]{
                "/api/incidents/" + id,
                "/api/incidents/" + id + "/summary",
                "/api/incidents/" + id + "/investigation",
                "/api/incidents/" + id + "/analysis"
            }) {
                MvcResult res = mockMvc.perform(get(ep).header("Authorization", "Bearer " + token)).andReturn();
                int status = res.getResponse().getStatus();
                if (status >= 400) {
                    throw new AssertionError("Endpoint " + ep + " failed with status " + status + ": " + res.getResponse().getContentAsString());
                }
            }
        }
    }
}
