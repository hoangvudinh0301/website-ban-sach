package com.example.bookshop.service;

import java.util.List;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import com.example.bookshop.dto.request.CategoryCreateRequest;
import com.example.bookshop.dto.response.CategoryResponse;
import com.example.bookshop.entity.Category;
import com.example.bookshop.exception.AppException;
import com.example.bookshop.exception.ErrorCode;
import com.example.bookshop.mapper.CategoryMapper;
import com.example.bookshop.repository.CategoryRepository;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class CategoryService {

    CategoryRepository categoryRepository;
    CategoryMapper categoryMapper;
    @PreAuthorize("hasRole('ADMIN')")
    public Category createCategory(CategoryCreateRequest request) {

        Category category = new Category();
        if (categoryRepository.existsByName(request.getName())) {
            throw new AppException(ErrorCode.CATEGORY_EXISTED);
        }

        category.setName(request.getName());
        return categoryRepository.save(category);
    }
    public CategoryResponse getCategory(String categoryId) {
        Category category = categoryRepository.findById(categoryId)
                .orElseThrow(() -> new AppException(ErrorCode.CATEGORY_NOT_EXISTED));
        return categoryMapper.toCategoryResponse(category);
    }
    
    public List<CategoryResponse> getCategoriesAsc() {
        return categoryRepository.getCategoriesWithBookCountAsc();
    }
    public List<Category> getCategories() {
        return categoryRepository.findAll();
    }
    public List<CategoryResponse> getCategoriesDesc() {
        return categoryRepository.getCategoriesWithBookCountDesc();
    }
    @PreAuthorize("hasRole('ADMIN')")
    public void deleteCategory(String categoryId) {
        if (!categoryRepository.existsById(categoryId)) {
            throw new AppException(ErrorCode.CATEGORY_NOT_EXISTED);
        }
        categoryRepository.deleteById(categoryId);
    }
}