package com.project.TMS.Backend.services.admin;

import com.project.TMS.Backend.dto.CommentDto;
import com.project.TMS.Backend.dto.TaskDto;
import com.project.TMS.Backend.dto.UserDto;
import com.project.TMS.Backend.entities.Comment;

import java.util.List;

public interface AdminService {

    List<UserDto> getUsers();

    TaskDto createTask(TaskDto task);

    List<TaskDto> getAllTasks();

    void deleteTask(Long id);

    TaskDto getTaskById(Long id);

    TaskDto updateTask(Long id,TaskDto taskDto);

    List<TaskDto> searchTaskByTitle(String title);

    CommentDto createComment(Long taskId, String content);

    List<CommentDto> getCommentsByTaskId(Long taskId);
}