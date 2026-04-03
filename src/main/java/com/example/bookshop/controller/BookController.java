package com.example.bookshop.controller;

import com.example.bookshop.repository.BookRepository;
import com.example.bookshop.repository.OrderItemRepository;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.example.bookshop.dto.request.BookCreateRequest;
import com.example.bookshop.dto.response.ApiResponse;
import com.example.bookshop.dto.response.BookResponse;
import com.example.bookshop.entity.Book;
import com.example.bookshop.exception.AppException;
import com.example.bookshop.exception.ErrorCode;
import com.example.bookshop.service.BookService;

import jakarta.validation.Valid;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.web.bind.annotation.PostMapping;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;


@RestController
@RequestMapping("/book")
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class BookController {
    
    OrderItemRepository orderItemRepository;
    BookRepository bookRepository;
    BookService bookService;

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ApiResponse<BookResponse> createBook(
            @RequestPart("book") @Valid BookCreateRequest request,
            @RequestPart(value = "files", required = false) List<MultipartFile> files) {

        System.out.println(files);

        return ApiResponse.<BookResponse>builder()
                .result(bookService.createBook(request, files))
                .build();
    }
    
    @GetMapping()
    public Page<Book> getBooks(
            @RequestParam(name="page", defaultValue = "0") int page, 
            @RequestParam(name="size", defaultValue = "10") int size) {
        return bookRepository.findAll(PageRequest.of(page, size));
    }
    @GetMapping("category/{categoryId}")
    public Page<Book> getBookByCategory(
            @PathVariable("categoryId") String categoryId,
            @RequestParam(name="page", defaultValue = "0") int page, 
            @RequestParam(name="size", defaultValue = "10") int size) {
        return bookService.getBookByCategory(categoryId, PageRequest.of(page, size));
    }
    @GetMapping("/search")
    public Page<Book> searchBooks(
        @RequestParam(name="keyword", required = false) String keyword,
        @RequestParam(name="page", defaultValue = "0") int page,
        @RequestParam(name="size", defaultValue = "10") int size) {
            
            Pageable pageable = PageRequest.of(page, size);

            return bookService.searchBooks(keyword, pageable);           
    }


    @GetMapping("/{bookId}")
    BookResponse getBook(@PathVariable("bookId") String bookId) {
        System.out.println(bookId);
        return bookService.getBook(bookId);
    }
    
    @PutMapping(value = "/{bookId}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ApiResponse<BookResponse> bookUpdate(
            @PathVariable("bookId") String bookId,
            @RequestPart("book") @Valid BookCreateRequest request,
            @RequestPart(value = "files", required = false) List<MultipartFile> files) {
        System.out.println("Updating");
        return ApiResponse.<BookResponse>builder()
                .result(bookService.updateBook(bookId, request, files))
                .build();
    }

    @DeleteMapping("/{bookId}")
    String deleteBook(@PathVariable("bookId") String bookId) {
        if (orderItemRepository.existsById(bookId)) {
            throw new AppException(ErrorCode.BOOK_IN_ORDER);
        }
        bookService.deleteBook(bookId);
        return "book has been deleted";
    }

    @GetMapping("/best-sellers")
    public List<Book> getBestSellers() {
        return bookService.getTop5BestSeller();
    } 
    
}
