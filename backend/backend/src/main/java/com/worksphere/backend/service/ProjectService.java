package com.worksphere.backend.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.worksphere.backend.entity.User;
import com.worksphere.backend.project.Project;
import com.worksphere.backend.repository.ProjectRepository;
import com.worksphere.backend.repository.UserRepository;

@Service
public class ProjectService {

    private final ProjectRepository projectRepository;
    private final UserRepository userRepository;

    public ProjectService(
        ProjectRepository projectRepository,
        UserRepository userRepository) {
    this.projectRepository = projectRepository;
    this.userRepository = userRepository;
}

    public Project createProject(Project project) {

    if (project.getOwnerId() == null) {
        throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Owner ID is required"
        );
    }

    User owner = userRepository.findById(project.getOwnerId())
            .orElseThrow(() -> new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Owner not found"
            ));

    project.setOwner(owner);

    return projectRepository.save(project);
}
    public List<Project> getAllProjects() {
        return projectRepository.findAll();
    }

    public Project getProjectById(Long id) {
        return projectRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Project not found with ID: " + id));
    }

   public Project updateProject(Long id, Project updatedProject) {

    Project existingProject = getProjectById(id);

    existingProject.setProjectName(updatedProject.getProjectName());
    existingProject.setDescription(updatedProject.getDescription());
    existingProject.setStatus(updatedProject.getStatus());
    existingProject.setStartDate(updatedProject.getStartDate());
    existingProject.setEndDate(updatedProject.getEndDate());

    if (updatedProject.getOwnerId() != null) {

        User owner = userRepository.findById(updatedProject.getOwnerId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Owner not found"
                ));

        existingProject.setOwner(owner);
    }

    return projectRepository.save(existingProject);
}

    public void deleteProject(Long id) {
        Project project = getProjectById(id);
        projectRepository.delete(project);
    }
}