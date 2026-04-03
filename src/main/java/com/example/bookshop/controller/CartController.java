package com.example.bookshop.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.bookshop.dto.request.CartItemUpdateRequest;
import com.example.bookshop.dto.request.CartRequest;
import com.example.bookshop.dto.response.ApiResponse;
import com.example.bookshop.dto.response.CartResponse;
import com.example.bookshop.service.CartService;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;




@RestController
@RequestMapping("/cart")
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class CartController {
    
    CartService cartService;

    @PostMapping("/add")
    public ApiResponse<CartResponse> addToCart(@RequestBody CartRequest request) {

        CartResponse result = cartService.addToCart(request);
        return ApiResponse.<CartResponse>builder()
                        .result(result)
                        .build();
    }
    @GetMapping("/my-cart")
    public ApiResponse<CartResponse> getMyCart(){
        return ApiResponse.<CartResponse>builder()
                        .result(cartService.getMyCart())
                        .build();
    }
    
    @DeleteMapping("/{cartItemId}")
    public ApiResponse<String> deleteCartItem(@PathVariable("cartItemId") String cartItemId) {
        cartService.removeCartItem(cartItemId);

        return ApiResponse.<String>builder()
                        .result("Item has been deleted")
                        .build();
    }

    @PutMapping("/modify")
    public ApiResponse<CartResponse> updateCartItem(@RequestBody CartItemUpdateRequest request){

        return ApiResponse.<CartResponse>builder()
                .result(cartService.updateCartItem(request))
                .build();
    }
    
}
