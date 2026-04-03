package com.example.bookshop.mapper;

import com.example.bookshop.entity.Publisher;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import com.example.bookshop.dto.request.PublisherCreateRequest;
import com.example.bookshop.dto.response.PublisherResponse;

@Mapper(componentModel = "spring")
public interface PublisherMapper {
    @Mapping(target = "id", ignore = true)
    Publisher toPublisher(PublisherCreateRequest request);
    PublisherResponse toPublisherResponse(Publisher publisher);
}
    
