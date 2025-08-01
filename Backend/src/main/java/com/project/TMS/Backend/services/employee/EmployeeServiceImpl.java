package com.project.TMS.Backend.services.employee;

import com.project.TMS.Backend.dto.CommentDto;
import com.project.TMS.Backend.dto.TaskDto;
import com.project.TMS.Backend.entities.Comment;
import com.project.TMS.Backend.entities.Task;
import com.project.TMS.Backend.entities.User;
import com.project.TMS.Backend.enums.TaskStatus;
import com.project.TMS.Backend.repositories.CommentRepository;
import com.project.TMS.Backend.repositories.TaskRepository;
import com.project.TMS.Backend.utils.JwtUtil;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Comparator;
import java.util.Date;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class EmployeeServiceImpl implements EmployeeService {

    private final TaskRepository taskRepository;
    private final JwtUtil jwtUtil;
    private final CommentRepository commentRepository;

    @Transactional
    @Override
    public List<TaskDto> getTasksByUserId() {
        User user = jwtUtil.getLoggedInUser();
        if (user != null) {
            return taskRepository.findAllByUserId(user.getId())
                    .stream()
                    .sorted(Comparator.comparing(Task::getDueDate).reversed())
                    .map(Task::getTaskDto)
                    .collect(Collectors.toList());
        }
        throw new EntityNotFoundException("User not found");
    }

    @Override
    @Transactional
    public TaskDto updateTask(Long id, String status) {
        Optional<Task> optionalTask = taskRepository.findById(id);
        if (optionalTask.isPresent()) {
            Task existingTask = optionalTask.get();
            existingTask.setTaskStatus(mapStringToTaskStatus(status));
            return taskRepository.save(existingTask).getTaskDto(); // Return the updated DTO
        }
        throw new EntityNotFoundException("Task not found with id: " + id);
    }

    @Override
    @Transactional
    public TaskDto getTaskById(Long id) {
        Optional<Task> optionalTask = taskRepository.findById(id);
        return optionalTask.map(Task::getTaskDto).orElse(null);
    }

    @Override
    @Transactional
    public CommentDto createComment(Long taskId, String content) {
        Optional<Task>optionalTask=taskRepository.findById(taskId);
        User user = jwtUtil.getLoggedInUser();
        if ((optionalTask.isPresent()) && (user != null)) {
            Comment comment = new Comment();
            comment.setCreatedAt(new Date());
            comment.setContent(content);
            comment.setTask(optionalTask.get());
            comment.setUser(user);
            return commentRepository.save(comment).getCommentDto();
        }
        throw new EntityNotFoundException("User or Task not found");
    }

    @Override
    @Transactional
    public List<CommentDto> getCommentsByTaskId(Long taskId) {
        return commentRepository.findAllByTaskId(taskId)
                .stream().map(Comment::getCommentDto)
                .collect(Collectors.toList());
    }

    private TaskStatus mapStringToTaskStatus(String status) {
        switch (status) {
            case "PENDING" -> {
                return TaskStatus.PENDING;
            }
            case "INPROGRESS" -> {
                return TaskStatus.INPROGRESS;
            }
            case "COMPLETED" -> {
                return TaskStatus.COMPLETED;
            }
            case "DEFERRED" -> {
                return TaskStatus.DEFERRED;
            }
            default -> {
                return TaskStatus.CANCELLED;
            }
        }
    }
}