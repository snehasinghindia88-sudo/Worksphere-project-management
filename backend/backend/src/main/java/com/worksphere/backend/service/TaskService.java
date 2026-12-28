
package com.worksphere.backend.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.worksphere.backend.entity.User;
import com.worksphere.backend.project.Project;
import com.worksphere.backend.repository.ProjectRepository;
import com.worksphere.backend.repository.TaskRepository;
import com.worksphere.backend.repository.UserRepository;
import com.worksphere.backend.task.Task;

@Service
public class TaskService {

    private final TaskRepository taskRepository;
    private final ProjectRepository projectRepository;
    private final UserRepository userRepository;

    public TaskService(
            TaskRepository taskRepository,
            ProjectRepository projectRepository,
            UserRepository userRepository) {

        this.taskRepository = taskRepository;
        this.projectRepository = projectRepository;
        this.userRepository = userRepository;
    }

    private void validateRelationships(Task task) {

        Long projectId = task.getProjectId();

        if (projectId == null) {
            throw new RuntimeException("Project ID is required!");
        }

        Project project = projectRepository.findById(projectId)
                .orElseThrow(() ->
        new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Project not found: " + projectId));
        task.setProject(project);

        Long userId = task.getAssignedTo();

        if (userId != null) {
            User user = userRepository.findById(userId)
                    .orElseThrow(() ->
        new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "User not found: " + userId));

            task.setAssignedUser(user);
        } else {
            task.setAssignedUser(null);
        }
    }

    public Task createTask(Task task) {
        validateRelationships(task);
        return taskRepository.save(task);
    }

    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    public Task getTaskById(Long id) {
        return taskRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Task not found with ID: " + id));
    }

    @Transactional
    public Task updateTask(Long id, Task updatedTask) {

        Task existingTask = getTaskById(id);

        existingTask.setTitle(updatedTask.getTitle());
        existingTask.setDescription(updatedTask.getDescription());
        existingTask.setStatus(updatedTask.getStatus());
        existingTask.setPriority(updatedTask.getPriority());
        existingTask.setDueDate(updatedTask.getDueDate());

        validateRelationships(updatedTask);

        existingTask.setProject(updatedTask.getProject());
        existingTask.setAssignedUser(updatedTask.getAssignedUser());

        return taskRepository.save(existingTask);
    }

    public void deleteTask(Long id) {
        Task task = getTaskById(id);
        taskRepository.delete(task);
    }
}
