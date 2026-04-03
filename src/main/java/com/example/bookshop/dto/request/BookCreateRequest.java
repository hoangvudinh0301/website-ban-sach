package com.example.bookshop.dto.request;

import java.math.BigDecimal;
import java.util.List;

import jakarta.validation.constraints.NotBlank;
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
public class BookCreateRequest {
    
    @NotBlank(message = "INPUT_REQUIRED")
    String name;
    @NotBlank(message = "INPUT_REQUIRED")
    String author;
    BigDecimal price;
    Double discount;
    int weight;
    int yearOfPublication;
    int noPages;
    String size;
    String cover;
    Long stock;
    String categoryId;
    String publisherId;
    List<BookImageRequest> images;
    List<String> remainImages;
    String description;
}
