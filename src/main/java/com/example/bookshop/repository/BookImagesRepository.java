package com.example.bookshop.repository;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.bookshop.entity.BookImages;

@Repository
public interface BookImagesRepository extends JpaRepository<BookImages, String>{

    void deleteByBookId(String bookId);
    
} 
