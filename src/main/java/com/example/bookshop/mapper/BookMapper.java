package com.example.bookshop.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

import com.example.bookshop.dto.request.BookCreateRequest;
import com.example.bookshop.dto.request.BookImageRequest;
import com.example.bookshop.dto.response.BookResponse;
import com.example.bookshop.entity.Book;
import com.example.bookshop.entity.BookImages;

@Mapper(componentModel = "spring")
public interface BookMapper {

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "category", ignore = true)
    @Mapping(target = "publisher", ignore = true)
    Book toBook(BookCreateRequest request);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "book", ignore = true)
    BookImages toBookImages(BookImageRequest request);
    BookResponse toBookResponse(Book book);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "category", ignore = true)
    @Mapping(target = "publisher", ignore = true)
    @Mapping(target = "images", ignore = true)
    void updateBook(@MappingTarget Book book, BookCreateRequest request);
}
