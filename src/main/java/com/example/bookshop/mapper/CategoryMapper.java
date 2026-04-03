package com.example.bookshop.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import com.example.bookshop.entity.Category;
import com.example.bookshop.dto.request.CategoryCreateRequest;
import com.example.bookshop.dto.response.CategoryResponse;

@Mapper(componentModel = "spring")
public interface CategoryMapper {
    @Mapping(target = "id", ignore = true)
    Category toCategory(CategoryCreateRequest request);
    CategoryResponse toCategoryResponse(Category category);
}