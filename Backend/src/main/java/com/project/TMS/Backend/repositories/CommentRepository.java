package com.project.TMS.Backend.repositories;


import com.project.TMS.Backend.dto.CommentDto;
import com.project.TMS.Backend.entities.Comment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CommentRepository extends JpaRepository<Comment, Long> {
    List<Comment> findAllByTaskId(Long taskId);

}
