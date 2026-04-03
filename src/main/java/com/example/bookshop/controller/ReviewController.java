package com.example.bookshop.controller;

import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.bookshop.dto.request.ReviewCreateRequest;
import com.example.bookshop.dto.response.ApiResponse;
import com.example.bookshop.dto.response.ReviewResponse;
import com.example.bookshop.service.ReviewService;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;



@RestController
@RequestMapping("reviews")
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class ReviewController {
    ReviewService reviewService;
    @PostMapping()  
    public ApiResponse<ReviewResponse> createReview(@RequestBody ReviewCreateRequest request) {

        ReviewResponse result = reviewService.createReview(request);
        return ApiResponse.<ReviewResponse>builder()
                            .result(result)
                            .build();

    }

    @GetMapping()
    public ApiResponse<List<ReviewResponse>> getOrders() {
        return ApiResponse.<List<ReviewResponse>>builder()
                        .result(reviewService.getReviews())
                        .build();
    }
    @GetMapping("/my-review")
    public ApiResponse<List<ReviewResponse>> myOrder() {
        return ApiResponse.<List<ReviewResponse>>builder()
                        .result(reviewService.getMyReviews())
                        .build();
    }

    @GetMapping("/{bookId}")
    public ApiResponse<List<ReviewResponse>> getBookReviews(@PathVariable("bookId") String bookId) {
        return ApiResponse.<List<ReviewResponse>>builder()
                        .result(reviewService.getBookReviews(bookId))
                        .build();
    }

    @GetMapping("/check/{bookId}")
    public ApiResponse<Boolean> checkReview(@PathVariable("bookId") String bookId) {
        return ApiResponse.<Boolean>builder()
                        .result(reviewService.getReviewsStatus(bookId))
                        .build();
    }
    
    @PutMapping("/{reviewId}/visibility")
    public ApiResponse<ReviewResponse> updateVisibility(@PathVariable("reviewId") String reviewId) {
        return ApiResponse.<ReviewResponse>builder()
                        .result(reviewService.toggleReviewVisibility(reviewId))
                        .build();
    }
}
