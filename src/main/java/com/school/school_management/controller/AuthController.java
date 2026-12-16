
package com.school.school_management.controller;

import com.school.school_management.dto.AuthResponse;
import com.school.school_management.dto.LoginRequest;
import com.school.school_management.dto.RegisterRequest;
import com.school.school_management.entity.AppUser;
import com.school.school_management.service.AuthService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(
            @RequestBody RegisterRequest request) {

        try {
            AppUser user = authService.registerUser(
                    request.getName(),
                    request.getEmail(),
                    request.getPassword()
            );

            // Never return the AppUser entity because it contains
            // the stored password hash.
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(Map.of("message", "Registration successful"));

        } catch (RuntimeException exception) {
            if ("Email already registered".equals(exception.getMessage())) {
                return ResponseEntity.status(HttpStatus.CONFLICT)
                        .body(Map.of("message", "Email already registered"));
            }

            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Registration failed"));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(
            @RequestBody LoginRequest request) {

        try {
            AuthResponse response = authService.loginUser(
                    request.getEmail(),
                    request.getPassword()
            );

            return ResponseEntity.ok(response);

        } catch (RuntimeException exception) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", "Invalid email or password"));
        }
    }
}
