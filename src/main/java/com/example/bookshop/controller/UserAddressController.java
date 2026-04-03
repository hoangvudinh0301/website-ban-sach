package com.example.bookshop.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.bookshop.dto.request.UserAddressCreateRequest;
import com.example.bookshop.dto.request.UserAddressUpdateRequest;
import com.example.bookshop.dto.response.ApiResponse;
import com.example.bookshop.dto.response.UserAddressResponse;
import com.example.bookshop.service.UserAddressService;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;

import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.List;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;





@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@Slf4j
public class UserAddressController {
    UserAddressService userAddressService;
    @PostMapping("/addresses")
    public ApiResponse<UserAddressResponse> createAddress(@RequestBody UserAddressCreateRequest request) {
        log.info("create address");
        UserAddressResponse result = userAddressService.createAddress(request);
        return ApiResponse.<UserAddressResponse>builder()
                            .result(result)
                            .build();
    }
    
    @GetMapping("/addresses")
    public ApiResponse<List<UserAddressResponse>> getUserAddresses() {
        log.info("user addresses");
        List<UserAddressResponse> result = userAddressService.getUserAddresses();
        return ApiResponse.<List<UserAddressResponse>>builder()
                            .result(result)
                            .build();
    }
    @GetMapping("/addresses/{addressId}")
    public ApiResponse getAddress(@PathVariable("addressId") String addressId) {
        UserAddressResponse result = userAddressService.getAddress(addressId);
        return ApiResponse.<UserAddressResponse>builder()
                            .result(result)
                            .build();
    }
    
    @PutMapping("/addresses/{addressId}")
    public ApiResponse<UserAddressResponse> updateAddress(@PathVariable("addressId") String addressId, @RequestBody UserAddressUpdateRequest request) {
        UserAddressResponse result = userAddressService.updateAddress(addressId, request);
        return ApiResponse.<UserAddressResponse>builder()
                            .result(result)
                            .build();
    }

    @DeleteMapping("/addresses/{addressId}")
    public ApiResponse<String> deleteAddress(@PathVariable("addressId") String addressId) {
        userAddressService.deleteAddress(addressId);
        return ApiResponse.<String>builder()
                            .result("Address has been deleted")
                            .build();
    }
}

