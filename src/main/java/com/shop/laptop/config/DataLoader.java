package com.shop.laptop.config;

import com.shop.laptop.entity.Role;
import com.shop.laptop.entity.User;
import com.shop.laptop.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataLoader {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Bean
    public ApplicationRunner loadData() {
        return args -> {
            // Create admin user if not exists
            if (!userRepository.existsByUsername("admin")) {
                User adminUser = User.builder()
                        .username("admin")
                        .email("admin@shop.com")
                        .password(passwordEncoder.encode("123456"))
                        .role(Role.ADMIN)
                        .isLocked(false)
                        .build();

                userRepository.save(adminUser);
                System.out.println("Admin user created successfully!");
            } else {
                System.out.println("Admin user already exists!");
            }
        };
    }
}

