
package com.school.school_management.service;

import com.school.school_management.dto.AuthResponse;
import com.school.school_management.entity.AppUser;
import com.school.school_management.repository.AppUserRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final AppUserRepository appUserRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(
            AppUserRepository appUserRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {

        this.appUserRepository = appUserRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    // Register a new user
    public AppUser registerUser(
            String name,
            String email,
            String password) {

        if (appUserRepository.existsByEmail(email)) {
            throw new RuntimeException("Email already registered");
        }

        AppUser user = new AppUser();

        user.setName(name);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(password));

        // Public registration always creates a TEACHER account
        user.setRole("TEACHER");

        return appUserRepository.save(user);
    }

    // Login an existing user
    public AuthResponse loginUser(String email, String password) {

        AppUser user = appUserRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("Invalid email or password"));

        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        String token = jwtService.generateToken(
                user.getEmail(),
                user.getRole()
        );

        return new AuthResponse(
                token,
                user.getName(),
                user.getEmail(),
                user.getRole()
        );
    }
}
