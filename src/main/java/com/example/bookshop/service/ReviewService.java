package com.example.bookshop.service;


import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Sort;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.example.bookshop.dto.request.ReviewCreateRequest;
import com.example.bookshop.dto.response.ReviewResponse;
import com.example.bookshop.entity.Book;
import com.example.bookshop.entity.Review;
import com.example.bookshop.entity.User;
import com.example.bookshop.exception.AppException;
import com.example.bookshop.exception.ErrorCode;
import com.example.bookshop.mapper.ReviewMapper;
import com.example.bookshop.repository.BookRepository;
import com.example.bookshop.repository.ReviewRepository;
import com.example.bookshop.repository.UserRepository;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class ReviewService {
    ReviewRepository reviewRepository;
    UserRepository userRepository;
    BookRepository bookRepository;
    ReviewMapper reviewMapper;
    public ReviewResponse createReview(ReviewCreateRequest request) {

        String userId = SecurityContextHolder
                            .getContext()
                            .getAuthentication()
                            .getName();
        boolean existed = reviewRepository
            .existsByUserIdAndBookId(userId, request.getBookId());
        if (existed) {
            throw new AppException(ErrorCode.HAS_REVIEWED);
        }
        User user = userRepository.findById(userId)
                        .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_EXISTED));

        Book book = bookRepository.findById(request.getBookId())
                        .orElseThrow(() -> new AppException(ErrorCode.BOOK_NOT_EXISTED));
        
        int count = Optional.ofNullable(book.getReviewCount()).orElse(0);
        Double avgRating = Optional.ofNullable(book.getAvgRating()).orElse(0.0);
        int newCount = count + 1;
        book.setReviewCount(newCount);
        Double newAvgRating = (avgRating * count + request.getRate()) / newCount;
        book.setAvgRating(newAvgRating);

        Review review = reviewMapper.toReview(request);
        review.setUser(user);
        review.setBook(book);
        review.setBookName(book.getName());
        review.setBookImage(book.getImages().get(0).getImageUrl());
        review.setUserName(user.getEmail());
        review.setIsVisible(true);
        return reviewMapper.toReviewResponse(reviewRepository.save(review));
    }
    @PreAuthorize("hasRole('ADMIN')")
    public List<ReviewResponse> getReviews() {
        return reviewRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt")).stream().map(reviewMapper::toReviewResponse).toList();
    }

    public List<ReviewResponse> getBookReviews(String bookId) {
        return reviewRepository.findByBookId(bookId).stream().map(reviewMapper::toReviewResponse).toList();
    }

    public List<ReviewResponse> getMyReviews() {
        String userId = SecurityContextHolder
                    .getContext()
                    .getAuthentication()
                    .getName();
        return reviewRepository.findByUserId(userId).stream().map(reviewMapper::toReviewResponse).toList();
    }
    @PreAuthorize("hasRole('ADMIN')")
    public ReviewResponse toggleReviewVisibility(String reviewId) {
        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new AppException(ErrorCode.REVIEW_NOT_EXISTED));

        review.setIsVisible(!review.getIsVisible());
        return reviewMapper.toReviewResponse(reviewRepository.save(review));
    }

    public boolean getReviewsStatus(String bookId) {
        String userId = SecurityContextHolder
                            .getContext()
                            .getAuthentication()
                            .getName();

        return reviewRepository.existsByUserIdAndBookId(userId, bookId);
    }
}
