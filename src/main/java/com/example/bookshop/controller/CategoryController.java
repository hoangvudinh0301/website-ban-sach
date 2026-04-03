package com.example.bookshop.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.bookshop.dto.request.CategoryCreateRequest;
import com.example.bookshop.dto.response.ApiResponse;
import com.example.bookshop.dto.response.CategoryResponse;
import com.example.bookshop.service.CategoryService;

import jakarta.validation.Valid;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;

import com.example.bookshop.entity.Category;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.List;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;




@RestController
@RequestMapping("/category")
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class CategoryController {
    
    CategoryService categoryService;
    @PostMapping
    ApiResponse<Category> createCategory(@RequestBody @Valid CategoryCreateRequest request) {
        ApiResponse<Category> apiResponse = new ApiResponse<>();
        apiResponse.setResult(categoryService.createCategory(request));
        return apiResponse;
    }
    @GetMapping()
    public List<Category> getCategories(){
        return categoryService.getCategories();
    }
    @GetMapping("/asc")
    public List<CategoryResponse> getCategoriesAsc(){
        return categoryService.getCategoriesAsc();
    }
    @GetMapping("/desc")
    public List<CategoryResponse> getCategoriesDesc(){
        return categoryService.getCategoriesDesc();
    }
    
    @GetMapping("/{categoryId}")
    CategoryResponse getCategory(@PathVariable("categoryId") String categoryId){
        return categoryService.getCategory(categoryId);
    }
    
    @DeleteMapping("/{categoryId}")
    String deleteCategory(@PathVariable("categoryId") String categoryId) {
        categoryService.deleteCategory(categoryId);
        return "category has been deleted";
    }
}