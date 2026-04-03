package com.example.bookshop.dto.request;

import com.example.bookshop.enums.OrderStatus;

import lombok.Data;

@Data
public class OrderStatusUpdate {
    OrderStatus orderStatus;
}
