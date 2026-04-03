package com.example.bookshop.repository;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.bookshop.entity.Book;


@Repository
public interface BookRepository extends JpaRepository<Book, String> {
    boolean existsByName(String name);
    
    @Query("""
    SELECT b FROM Book b
    WHERE (:keywork IS NULL
    OR LOWER(b.name) LIKE LOWER(CONCAT('%', :keywork, '%'))
    OR LOWER(b.category.name) LIKE LOWER(CONCAT('%', :keywork, '%'))
    OR LOWER(b.author) LIKE LOWER(CONCAT('%', :keywork, '%'))
    OR LOWER(b.publisher.publisherName) LIKE LOWER(CONCAT('%', :keywork, '%')))
    """)
    Page<Book> searchBooks(
            @Param("keywork") String keywork,
            Pageable pageable
    );
    Page<Book> findByCategoryId(String categoryId, Pageable pageable);

    List<Book> findTop5ByOrderBySoldDesc();
}
