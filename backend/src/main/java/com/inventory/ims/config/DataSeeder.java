package com.inventory.ims.config;

import com.inventory.ims.entity.Role;
import com.inventory.ims.entity.User;
import com.inventory.ims.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        userRepository.findByEmail("admin@example.com").ifPresentOrElse(
            admin -> {
                admin.setPassword(passwordEncoder.encode("admin123"));
                userRepository.save(admin);
            },
            () -> {
                User admin = new User();
                admin.setUsername("admin");
                admin.setEmail("admin@example.com");
                admin.setPassword(passwordEncoder.encode("admin123"));
                admin.setRole(Role.ROLE_ADMIN);
                userRepository.save(admin);
            }
        );

        userRepository.findByEmail("rohithsaravanan205@gmail.com").ifPresentOrElse(
            user -> {
                user.setPassword(passwordEncoder.encode("SRohith@2008"));
                user.setRole(Role.ROLE_ADMIN);
                userRepository.save(user);
            },
            () -> {
                User user = new User();
                user.setUsername("rohith");
                user.setEmail("rohithsaravanan205@gmail.com");
                user.setPassword(passwordEncoder.encode("SRohith@2008"));
                user.setRole(Role.ROLE_ADMIN);
                userRepository.save(user);
            }
        );

        System.out.println("=========================================================");
        System.out.println("Admin Credentials Ensured:");
        System.out.println("1) Email: admin@example.com | Password: admin123");
        System.out.println("2) Email: rohithsaravanan205@gmail.com | Password: SRohith@2008");
        System.out.println("Total Users in DB: " + userRepository.count());
        System.out.println("=========================================================");
    }
}
