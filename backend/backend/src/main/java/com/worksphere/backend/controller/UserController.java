
package com.worksphere.backend.controller;

import java.util.List;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.worksphere.backend.repository.UserRepository;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    private final UserRepository userRepository;

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping("/employees")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public List<EmployeeOption> getEmployees() {

        return userRepository.findAll()
                .stream()
                .filter(user -> "EMPLOYEE".equalsIgnoreCase(user.getRole()))
                .map(user -> new EmployeeOption(
                        user.getUserId(),
                        user.getName(),
                        user.getEmail()
                ))
                .toList();
    }

    public record EmployeeOption(
            Long userId,
            String name,
            String email
    ) {}
}
