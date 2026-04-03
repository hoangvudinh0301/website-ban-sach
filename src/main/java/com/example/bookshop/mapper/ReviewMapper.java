package com.example.bookshop.mapper;

import org.mapstruct.Mapper;

import com.example.bookshop.dto.request.ReviewCreateRequest;
import com.example.bookshop.dto.response.ReviewResponse;
import com.example.bookshop.entity.Review;

@Mapper(componentModel = "spring")
public interface ReviewMapper {
    
    Review toReview(ReviewCreateRequest request);
    ReviewResponse toReviewResponse(Review review);
}
