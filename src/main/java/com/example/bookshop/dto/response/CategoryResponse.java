package com.example.bookshop.dto.response;

import lombok.*;
import lombok.experimental.FieldDefaults;

@Data
@NoArgsConstructor
@Builder
@FieldDefaults(level = AccessLevel.PRIVATE)
public class CategoryResponse {

    String id;
    String name;
    Long totalBooks;

    public CategoryResponse(String id, String name, Long totalBooks) {
        this.id = id;
        this.name = name;
        this.totalBooks = totalBooks;
    }
}