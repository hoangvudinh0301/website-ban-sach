package com.example.bookshop.dto.response;

import java.math.BigDecimal;
import java.util.List;
import com.example.bookshop.entity.Category;
import com.example.bookshop.entity.Publisher;
import com.example.bookshop.entity.BookImages;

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
public class BookResponse {
    String id;
    String name;
    String author;
    BigDecimal price;
    Double discount;
    int weight;
    int yearOfPublication;
    int noPages;
    String size;
    String cover;
    Long stock;
    Long sold;
    Double avgRating;
    int reviewCount;
    Category category;
    Publisher publisher;
    List<BookImages> images;
    String description;
}
