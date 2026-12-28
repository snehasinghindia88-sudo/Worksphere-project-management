
package com.worksphere.backend.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.worksphere.backend.entity.User;
import com.worksphere.backend.project.Project;
import com.worksphere.backend.repository.ProjectRepository;
import com.worksphere.backend.repository.UserRepository;
import com.worksphere.backend.security.CurrentUserService;

@Service
public class ProjectService {

    private final ProjectRepository projectRepository;
    private final UserRepository userRepository;
    private final CurrentUserService currentUserService;

    public ProjectService(
            ProjectRepository projectRepository,
            UserRepository userRepository,
            CurrentUserService currentUserService) {
        this.projectRepository = projectRepository;
        this.userRepository = userRepository;
        this.currentUserService = currentUserService;
    }

    public Project createProject(Project project) {

        User currentUser = currentUserService.getCurrentUser();

        if ("ADMIN".equalsIgnoreCase(currentUser.getRole())
                && project.getOwnerId() != null) {

            User owner = userRepository.findById(project.getOwnerId())
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.BAD_REQUEST, "Owner not found"));

            project.setOwner(owner);

        } else {
            project.setOwner(currentUser);
        }

        return projectRepository.save(project);
    }

    public List<Project> getAllProjects() {

        User currentUser = currentUserService.getCurrentUser();

        if ("ADMIN".equalsIgnoreCase(currentUser.getRole())) {
            return projectRepository.findAll();
        }

        if ("MANAGER".equalsIgnoreCase(currentUser.getRole())) {
            return projectRepository.findByOwnerUserId(currentUser.getUserId());
        }

        if ("EMPLOYEE".equalsIgnoreCase(currentUser.getRole())) {
            return projectRepository.findProjectsAssignedToEmployee(
                    currentUser.getUserId());
        }

        throw new ResponseStatusException(
                HttpStatus.FORBIDDEN, "Access denied");
    }

    public Project getProjectById(Long id) {

        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Project not found"));

        User currentUser = currentUserService.getCurrentUser();

        if ("ADMIN".equalsIgnoreCase(currentUser.getRole())) {
            return project;
        }

        if ("MANAGER".equalsIgnoreCase(currentUser.getRole())
                && project.getOwner() != null
                && project.getOwner().getUserId().equals(currentUser.getUserId())) {
            return project;
        }

        if ("EMPLOYEE".equalsIgnoreCase(currentUser.getRole())
                && projectRepository.findProjectsAssignedToEmployee(
                        currentUser.getUserId()).stream()
                        .anyMatch(p -> p.getProjectId().equals(id))) {
            return project;
        }

        throw new ResponseStatusException(
                HttpStatus.FORBIDDEN, "You cannot access this project");
    }

    public Project updateProject(Long id, Project updatedProject) {

        User currentUser = currentUserService.getCurrentUser();
        Project existingProject = getProjectById(id);

        if (!"ADMIN".equalsIgnoreCase(currentUser.getRole())
                && !"MANAGER".equalsIgnoreCase(currentUser.getRole())) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN, "You cannot update projects");
        }

        existingProject.setProjectName(updatedProject.getProjectName());
        existingProject.setDescription(updatedProject.getDescription());
        existingProject.setStatus(updatedProject.getStatus());
        existingProject.setStartDate(updatedProject.getStartDate());
        existingProject.setEndDate(updatedProject.getEndDate());

        if ("ADMIN".equalsIgnoreCase(currentUser.getRole())
                && updatedProject.getOwnerId() != null) {

            User owner = userRepository.findById(updatedProject.getOwnerId())
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.BAD_REQUEST, "Owner not found"));

            existingProject.setOwner(owner);
        }

        return projectRepository.save(existingProject);
    }

    public void deleteProject(Long id) {

        User currentUser = currentUserService.getCurrentUser();
        Project project = getProjectById(id);

        if (!"ADMIN".equalsIgnoreCase(currentUser.getRole())) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN, "Only ADMIN can delete projects");
        }

        projectRepository.delete(project);
    }
}
