
package com.school.school_management.config;

import com.school.school_management.entity.AppUser;
import com.school.school_management.repository.AppUserRepository;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class AdminUserInitializer {

    @Value("${ADMIN_NAME:}")
    private String adminName;

    @Value("${ADMIN_EMAIL:}")
    private String adminEmail;

    @Value("${ADMIN_PASSWORD:}")
    private String adminPassword;

    @Bean
    public ApplicationRunner createAdminUser(
            AppUserRepository repository,
            PasswordEncoder passwordEncoder) {

        return args -> {

            // Do not create an Admin if credentials are missing
            if (adminName.isBlank()
                    || adminEmail.isBlank()
                    || adminPassword.isBlank()) {

                System.out.println(
                        "Admin initialization skipped: credentials not configured."
                );
                return;
            }

            // Avoid creating duplicate Admin accounts
            if (repository.existsByEmail(adminEmail)) {
                System.out.println("Admin account already exists.");
                return;
            }

            AppUser admin = new AppUser();

            admin.setName(adminName);
            admin.setEmail(adminEmail);
            admin.setPassword(
                    passwordEncoder.encode(adminPassword)
            );
            admin.setRole("ADMIN");

            repository.save(admin);

            System.out.println("Admin account created successfully.");
        };
    }
}
