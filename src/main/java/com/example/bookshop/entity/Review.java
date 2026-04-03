package com.example.bookshop.entity;

import java.time.LocalDateTime;

import org.hibernate.annotations.CreationTimestamp;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.FieldDefaults;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE)
public class Review {
    
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    String id;

    int rate;

    @Column(columnDefinition = "TEXT")
    String comment;

    @ManyToOne
    @JoinColumn(name = "user_id")
    User user;
    String userName;
    @ManyToOne
    @JoinColumn(name = "book_id")
    Book book;
    String bookName;
    String bookImage;

    Boolean isVisible;
    @CreationTimestamp
    LocalDateTime createdAt;

}
