package com.example.bookshop.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import com.example.bookshop.dto.request.CartRequest;
import com.example.bookshop.dto.response.CartItemResponse;
import com.example.bookshop.dto.response.CartResponse;
import com.example.bookshop.entity.Cart;
import com.example.bookshop.entity.CartItem;

@Mapper(componentModel = "spring")
public interface CartMapper {
    Cart toCart(CartRequest request);
    @Mapping(target = "userId", source = "user.id")
    @Mapping(target = "cartItems", source = "items")
    CartResponse toCartResponse(Cart cart);

    @Mapping(target = "bookId", source = "book.id")
    CartItemResponse toCartItemResponse(CartItem item);
}
