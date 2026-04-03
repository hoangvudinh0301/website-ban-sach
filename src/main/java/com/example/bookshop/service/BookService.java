package com.example.bookshop.service;


import java.util.ArrayList;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.example.bookshop.dto.request.BookCreateRequest;
import com.example.bookshop.dto.response.ApiResponse;
import com.example.bookshop.dto.response.BookResponse;
import com.example.bookshop.entity.Book;
import com.example.bookshop.entity.BookImages;
import com.example.bookshop.entity.Category;
import com.example.bookshop.entity.Publisher;
import com.example.bookshop.exception.AppException;
import com.example.bookshop.exception.ErrorCode;
import com.example.bookshop.mapper.BookMapper;
import com.example.bookshop.repository.BookRepository;
import com.example.bookshop.repository.CategoryRepository;
import com.example.bookshop.repository.OrderItemRepository;
import com.example.bookshop.repository.PublisherRepository;

import jakarta.transaction.Transactional;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class BookService {
    
    BookRepository bookRepository;
    CategoryRepository categoryRepository;
    PublisherRepository publisherRepository;
    OrderItemRepository orderItemRepository;
    BookMapper bookMapper;
    UploadImagesService uploadImagesService;

    @PreAuthorize("hasRole('ADMIN')")
    @Transactional
    public BookResponse createBook(BookCreateRequest request, List<MultipartFile> files) {

        if (bookRepository.existsByName(request.getName())) {
            throw new AppException(ErrorCode.BOOK_EXISTED);
        }
        Book book = bookMapper.toBook(request);

        Category category = categoryRepository.findById(request.getCategoryId())
            .orElseThrow(() -> new AppException(ErrorCode.CATEGORY_NOT_EXISTED));

        Publisher publisher = publisherRepository.findById(request.getPublisherId())
            .orElseThrow(() -> new AppException(ErrorCode.PUBLISHER_NOT_EXISTED));
        

        book.setCategory(category);
        book.setPublisher(publisher);

        if (files != null && !files.isEmpty()) {
            if (book.getImages() == null) book.setImages(new ArrayList<>());
            else book.getImages().clear(); 
            for (MultipartFile file : files) {
                String url = uploadImagesService.uploadFile(file);
                BookImages image = new BookImages();
                image.setImageUrl(url);
                image.setBook(book);
                book.getImages().add(image);
            }
            System.out.println(book.getImages());
        }
        try {
            System.out.println("Đang lưu book...");
            Book saved = bookRepository.saveAndFlush(book);
            return bookMapper.toBookResponse(saved);
        } catch (Exception e) {
            e.printStackTrace(); 
            throw e;
        }
    }
    public Page<Book> searchBooks(String keywork, Pageable pageable) {
        return bookRepository.searchBooks(keywork, pageable);
    }
    public List<Book> getBooks() {
        return bookRepository.findAll();
    }
    public Page<Book> getBookByCategory(String categoryId, Pageable pageable) {
        return bookRepository.findByCategoryId(categoryId, pageable);
    }
    @PreAuthorize("hasRole('ADMIN')")
    public void deleteBook(String bookId) {

        if (orderItemRepository.existsByBookId(bookId)) { 
            throw new AppException(ErrorCode.BOOK_IN_ORDER);
        }
        
        if (!bookRepository.existsById(bookId)) {
            throw new AppException(ErrorCode.BOOK_NOT_EXISTED);
        }
        bookRepository.deleteById(bookId);
    }
    @PreAuthorize("hasRole('ADMIN')")
    @Transactional
    public BookResponse updateBook(String bookId, BookCreateRequest request, List<MultipartFile> files) {
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new AppException(ErrorCode.BOOK_NOT_EXISTED));
        
        bookMapper.updateBook(book, request);

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new AppException(ErrorCode.CATEGORY_NOT_EXISTED));
        book.setCategory(category);
        Publisher publisher = publisherRepository.findById(request.getPublisherId())
                .orElseThrow(() -> new AppException(ErrorCode.PUBLISHER_NOT_EXISTED));
        book.setPublisher(publisher);
        
        if (request.getRemainImages() != null) {
            book.getImages().removeIf(img -> !request.getRemainImages().contains(img.getImageUrl()));
        } else {
            book.getImages().clear(); 
        }
        if (files != null && !files.isEmpty()) {
            

            for (MultipartFile file : files) {
                String url = uploadImagesService.uploadFile(file);
                BookImages image = new BookImages();
                image.setImageUrl(url);
                image.setBook(book);
                book.getImages().add(image);
            }
        }

        return bookMapper.toBookResponse(bookRepository.save(book));
    }
    public List<Book> getTop5BestSeller() {
        return bookRepository.findTop5ByOrderBySoldDesc();
    }
    public BookResponse getBook(String bookId) {
        Book book = bookRepository.findById(bookId)
            .orElseThrow(() -> new AppException(ErrorCode.BOOK_NOT_EXISTED));
        return bookMapper.toBookResponse(book);
    }
}
