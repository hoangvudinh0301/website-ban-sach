package com.example.bookshop.entity;

import java.time.LocalDateTime;

import org.hibernate.annotations.CreationTimestamp;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BookImages {
    @JsonIgnore
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)

    String id;
    String imageUrl;
    @CreationTimestamp
    LocalDateTime createdAt;
    
    @ManyToOne
    @JoinColumn(name = "book_id")
    @JsonIgnore
    @ToString.Exclude
    Book book;
}
