package com.example.bookshop.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.bookshop.entity.Review;

public interface ReviewRepository extends JpaRepository<Review, String>{

    Optional<Review> findById(String id);
    List<Review> findByUserId(String userId);
    List<Review> findByBookId(String bookId);
    boolean existsByUserIdAndBookId(String userId, String bookId);
}
