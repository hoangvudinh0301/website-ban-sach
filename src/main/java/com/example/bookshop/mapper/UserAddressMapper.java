package com.example.bookshop.mapper;


import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;

import com.example.bookshop.dto.request.UserAddressCreateRequest;
import com.example.bookshop.dto.request.UserAddressUpdateRequest;
import com.example.bookshop.dto.response.UserAddressResponse;
import com.example.bookshop.entity.UserAddress;

@Mapper(componentModel = "spring")
public interface UserAddressMapper {

    UserAddress toUserAddress(UserAddressCreateRequest request);
    UserAddressResponse toUserAddressResponse(UserAddress userAddress);
    void updateAddress(@MappingTarget UserAddress userAddress, UserAddressUpdateRequest request);
}
