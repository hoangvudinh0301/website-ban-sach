package com.example.bookshop.configuration;


import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import com.example.bookshop.entity.User;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.example.bookshop.enums.Role;
import com.example.bookshop.repository.UserRepository;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;

@Configuration
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@Slf4j
public class ApplicationInitConfig {
    
    PasswordEncoder passwordEncoder;

    @Bean
    ApplicationRunner applicationRunner(UserRepository userRepository){
        return args -> {
            if (userRepository.findByEmail("hoangvudinh31@gmail.com").isEmpty()){
                var role = Role.ADMIN;

                User user = User.builder()
                        .email("hoangvudinh31@gmail.com")
                        .password(passwordEncoder.encode("12345678"))
                        .role(role)
                        .build();
                
                userRepository.save(user);
                log.warn("admin user has been created with default password: 12345678, please change it");
            }

        };
    }
}
