package com.example.bookshop.dto.request;

import java.time.LocalDateTime;

import org.hibernate.annotations.CreationTimestamp;

import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.FieldDefaults;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@FieldDefaults(level = AccessLevel.PRIVATE)
public class BookImageRequest {
    @CreationTimestamp
    LocalDateTime createdAt;
    String imageUrl;
    
}