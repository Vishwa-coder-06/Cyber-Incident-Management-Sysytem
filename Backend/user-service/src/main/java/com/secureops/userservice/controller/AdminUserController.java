package com.secureops.userservice.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.secureops.userservice.client.AuditServiceClient;
import com.secureops.userservice.dto.AdminUserRequest;
import com.secureops.userservice.entity.User;
import com.secureops.userservice.service.UserService;

@RestController
@RequestMapping("/api/admin/users")
@PreAuthorize("hasRole('ADMIN')")
public class AdminUserController {

    private final UserService userService;
    private final AuditServiceClient auditServiceClient;

    public AdminUserController(UserService userService, AuditServiceClient auditServiceClient) {
        this.userService = userService;
        this.auditServiceClient = auditServiceClient;
    }

    @GetMapping
    public List<User> getAllUsers(
            @RequestParam(required = false) String role,
            @RequestParam(required = false) String status) {
        if ((role != null && !role.isBlank()) || (status != null && !status.isBlank())) {
            return userService.getUsersFiltered(role, status);
        }
        return userService.getAllUsers();
    }

    @GetMapping("/search")
    public List<User> searchUsers(@RequestParam String keyword) {
        return userService.searchUsers(keyword);
    }

    @GetMapping("/{id}")
    public User getUserById(@PathVariable Long id) {
        return userService.getUserById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public User createUser(@RequestBody AdminUserRequest request) {
        User created = userService.createUserByAdmin(request);
        auditServiceClient.logEvent(created.getUserId(), "USER_CREATED",
                "Admin created user " + created.getEmail() + " with role " + created.getRole(), "CREATE");
        return created;
    }

    @PutMapping("/{id}")
    public User updateUser(@PathVariable Long id, @RequestBody AdminUserRequest request) {
        User updated = userService.updateUserByAdmin(id, request);
        auditServiceClient.logEvent(id, "USER_UPDATED",
                "Admin updated user #" + id + " (" + updated.getEmail() + ")", "UPDATE");
        return updated;
    }

    @PatchMapping("/{id}/status")
    public User updateUserStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        String status = body != null ? body.get("status") : null;
        User updated = userService.updateUserStatusByAdmin(id, status);
        auditServiceClient.logEvent(id, "USER_STATUS_CHANGED",
                "Admin set user #" + id + " status to " + updated.getStatus(), "UPDATE");
        return updated;
    }

    @DeleteMapping("/{id}")
    public Map<String, String> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        auditServiceClient.logEvent(id, "USER_DELETED",
                "Admin deleted user #" + id, "DELETE");
        return Map.of("message", "User deleted successfully");
    }
}
