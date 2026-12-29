package com.secureops.userservice;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import com.secureops.userservice.security.JwtUtil;

@SpringBootTest
@AutoConfigureMockMvc
class UserServiceApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private JwtUtil jwtUtil;

    @Test
    void contextLoads() {
    }

    @Test
    void testUserEndpoints() throws Exception {
        String token = jwtUtil.generateToken("vishwa@gmail.com", "ADMIN");
        for (String ep : new String[]{
            "/api/users",
            "/api/users/email/don@gmail.com",
            "/api/users/role/ANALYST",
            "/api/users/me"
        }) {
            MvcResult res = mockMvc.perform(get(ep).header("Authorization", "Bearer " + token)).andReturn();
            int status = res.getResponse().getStatus();
            System.out.println("TEST_RESULT " + ep + " -> " + status + " : " + res.getResponse().getContentAsString());
            if (status >= 400) {
                throw new AssertionError("Endpoint " + ep + " failed: " + status + " " + res.getResponse().getContentAsString());
            }
        }
    }
}
