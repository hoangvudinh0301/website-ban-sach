package com.example.bookshop.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

import com.example.bookshop.dto.request.UserCreateRequest;
import com.example.bookshop.dto.request.ProfileUpdateRequest;
import com.example.bookshop.dto.response.UserResponse;
import com.example.bookshop.entity.User;

@Mapper(componentModel = "spring")
public interface UserMapper {

    @Mapping(target = "id", ignore = true)
    User toUser(UserCreateRequest request);
    UserResponse toUserResponse(User user);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "email", ignore = true)
    void updateProfile(@MappingTarget User user, ProfileUpdateRequest request);
}   

