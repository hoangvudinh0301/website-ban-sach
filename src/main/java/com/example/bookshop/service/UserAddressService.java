package com.example.bookshop.service;

import java.util.List;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.example.bookshop.dto.request.UserAddressCreateRequest;
import com.example.bookshop.dto.request.UserAddressUpdateRequest;
import com.example.bookshop.dto.response.UserAddressResponse;
import com.example.bookshop.entity.User;
import com.example.bookshop.entity.UserAddress;
import com.example.bookshop.exception.AppException;
import com.example.bookshop.exception.ErrorCode;
import com.example.bookshop.mapper.UserAddressMapper;
import com.example.bookshop.repository.UserAddressRepository;
import com.example.bookshop.repository.UserRepository;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class UserAddressService {
    
    UserAddressRepository userAddressRepository;
    UserRepository userRepository;
    UserAddressMapper userAddressMapper;
    public UserAddressResponse createAddress(UserAddressCreateRequest request) {
        String userId = SecurityContextHolder.getContext()
                        .getAuthentication()
                        .getName();
        User user = userRepository.findById(userId)
                    .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_EXISTED));
        
        UserAddress userAddress = userAddressMapper.toUserAddress(request);
        userAddress.setUser(user);
        return userAddressMapper.toUserAddressResponse(userAddressRepository.save(userAddress));
    }
    public UserAddressResponse getAddress(String addressId) {
        return userAddressMapper.toUserAddressResponse(userAddressRepository.findById(addressId)
            .orElseThrow(() -> new AppException(ErrorCode.ADDRESS_NOT_EXISTED)));
    }
    public List<UserAddressResponse> getUserAddresses() {
        String userId = SecurityContextHolder.getContext()
                        .getAuthentication()
                        .getName();
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_EXISTED));
        return userAddressRepository.findByUserId(user.getId()).stream().map(userAddressMapper::toUserAddressResponse).toList();
    }

    public UserAddressResponse updateAddress(String addressId, UserAddressUpdateRequest request) {
        
        UserAddress address = userAddressRepository.findById(addressId) 
                                .orElseThrow(() -> new AppException(ErrorCode.ADDRESS_NOT_EXISTED));

        userAddressMapper.updateAddress(address, request);
        return userAddressMapper.toUserAddressResponse(userAddressRepository.save(address));        
    }

    public void deleteAddress(String addressId) {

        if (!userAddressRepository.existsById(addressId))
            throw new AppException(ErrorCode.ADDRESS_NOT_EXISTED);
        userAddressRepository.deleteById(addressId);
    }
}   
