package com.example.bookshop.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import com.example.bookshop.dto.request.OrderCreateRequest;
import com.example.bookshop.dto.response.OrderItemResponse;
import com.example.bookshop.dto.response.OrderResponse;
import com.example.bookshop.entity.Order;
import com.example.bookshop.entity.OrderItem;

@Mapper(componentModel = "spring")
public interface OrderMapper {

    Order toOrder(OrderCreateRequest request);
    @Mapping(target = "userId", source = "user.id")
    OrderResponse toOrderResponse(Order order);
    @Mapping(target = "bookId", source = "book.id")
    OrderItemResponse tOrderItemResponse(OrderItem orderItem);
}