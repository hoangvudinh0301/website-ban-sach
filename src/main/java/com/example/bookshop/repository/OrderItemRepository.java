package com.example.bookshop.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.bookshop.entity.OrderItem;

public interface OrderItemRepository extends JpaRepository<OrderItem, String>{
    boolean existsByBookId(String bookId);
}
