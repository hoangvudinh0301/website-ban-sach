package com.example.bookshop.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.example.bookshop.dto.response.CategoryResponse;
import com.example.bookshop.entity.Category;

@Repository

public interface CategoryRepository extends JpaRepository<Category, String>{
    boolean existsByName(String name);
    boolean existsById(String id);

    @Query("""
        SELECT new com.example.bookshop.dto.response.CategoryResponse(
            c.id,
            c.name,
            COUNT(b.id)
        )
        FROM Category c
        LEFT JOIN Book b ON b.category.id = c.id
        JOIN Review r ON r.book.id = b.id
        GROUP BY c.id, c.name
        ORDER BY COUNT(b.id) ASC
    """)
    List<CategoryResponse> getCategoriesWithBookCountAsc();
    @Query("""
        SELECT new com.example.bookshop.dto.response.CategoryResponse(
            c.id,
            c.name,
            COUNT(b.id)
        )
        FROM Category c
        LEFT JOIN Book b ON b.category.id = c.id
        JOIN Review r ON r.book.id = b.id
        GROUP BY c.id, c.name
        ORDER BY COUNT(b.id) DESC
    """)
    List<CategoryResponse> getCategoriesWithBookCountDesc();
}