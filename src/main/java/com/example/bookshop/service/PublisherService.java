package com.example.bookshop.service;

import java.util.List;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import com.example.bookshop.dto.request.PublisherCreateRequest;
import com.example.bookshop.dto.response.PublisherResponse;
import com.example.bookshop.entity.Publisher;
import com.example.bookshop.exception.AppException;
import com.example.bookshop.exception.ErrorCode;
import com.example.bookshop.mapper.PublisherMapper;
import com.example.bookshop.repository.PublisherRepository;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)

public class PublisherService {
    
    PublisherRepository publisherRepository;
    PublisherMapper publisherMapper;
    @PreAuthorize("hasRole('ADMIN')")
    public Publisher createPublisher(PublisherCreateRequest request) {
        
        Publisher publisher = new Publisher();
        
        if (publisherRepository.existsByPublisherName(request.getPublisherName())) {
            throw new AppException(ErrorCode.PUBLISHER_EXISTED);
        }

        publisher.setPublisherName(request.getPublisherName());
        return publisherRepository.save(publisher);
    }    
    @PreAuthorize("hasRole('ADMIN')")
    public List<Publisher> getPublishers() {
        return publisherRepository.findAll();
    }
    @PreAuthorize("hasRole('ADMIN')")
    public PublisherResponse getPublisher(String publisherId) {
        Publisher publisher = publisherRepository.findById(publisherId)
                .orElseThrow(() -> new AppException(ErrorCode.PUBLISHER_NOT_EXISTED));
        return publisherMapper.toPublisherResponse(publisher);
    }
    @PreAuthorize("hasRole('ADMIN')")
    public void deletePublisher(String publisherId) {

        if (!publisherRepository.existsById(publisherId)) {
            throw new AppException(ErrorCode.PUBLISHER_NOT_EXISTED);
        }
        publisherRepository.deleteById(publisherId);
    }
}
