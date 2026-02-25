package com.delitrack.config;

import com.delitrack.entity.ERole;
import com.delitrack.entity.Role;
import com.delitrack.repository.RoleRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.Arrays;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initRoles(RoleRepository roleRepository) {
        return args -> {
            Arrays.stream(ERole.values()).forEach(eRole -> {
                if (roleRepository.findByName(eRole).isEmpty()) {
                    Role role = new Role();
                    role.setName(eRole);
                    roleRepository.save(role);
                }
            });
        };
    }
}
