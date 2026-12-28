
package com.worksphere.backend.security;

import org.springframework.stereotype.Service;

import com.worksphere.backend.entity.User;

@Service
public class RoleService {

    private final CurrentUserService currentUserService;

    public RoleService(CurrentUserService currentUserService) {
        this.currentUserService = currentUserService;
    }

    public boolean isAdmin() {
        User user = currentUserService.getCurrentUser();
        return "ADMIN".equalsIgnoreCase(user.getRole());
    }

    public boolean isManager() {
        User user = currentUserService.getCurrentUser();
        return "MANAGER".equalsIgnoreCase(user.getRole());
    }

    public boolean isEmployee() {
        User user = currentUserService.getCurrentUser();
        return "EMPLOYEE".equalsIgnoreCase(user.getRole());
    }
}
