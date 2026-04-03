package com.example.bookshop.controller;

import org.springframework.web.bind.annotation.RestController;

import com.example.bookshop.dto.request.PublisherCreateRequest;
import com.example.bookshop.dto.response.ApiResponse;
import com.example.bookshop.dto.response.PublisherResponse;
import com.example.bookshop.entity.Publisher;
import com.example.bookshop.service.PublisherService;

import jakarta.validation.Valid;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;

import java.util.List;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;


@RestController
@RequestMapping("/publisher")
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class PublisherController {
    
    PublisherService publisherService;

    @PostMapping
    ApiResponse<Publisher> createPublisher(@RequestBody @Valid PublisherCreateRequest request) {
        ApiResponse<Publisher> apiResponse = new ApiResponse<>();
        apiResponse.setResult(publisherService.createPublisher(request));
        return apiResponse;
    }
    @GetMapping()
    public List<Publisher> getAll() { 
        return publisherService.getPublishers();
    }

    @GetMapping("/{publisherId}")
    PublisherResponse getPublisher(@PathVariable("publisherId") String publisherId){
        return publisherService.getPublisher(publisherId);
    }
    
    @DeleteMapping("/{publisherId}")
    public String deletePublisher(@PathVariable("publisherId") String publisherId) {
        publisherService.deletePublisher(publisherId);
        return "Đã xóa nhà xuất bản";
    }
    
}
