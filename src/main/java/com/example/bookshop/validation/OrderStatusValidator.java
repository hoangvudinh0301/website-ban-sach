package com.example.bookshop.validation;

import com.example.bookshop.enums.OrderStatus;

public class OrderStatusValidator {

    public static boolean isValidTransition(OrderStatus current, OrderStatus next) {
        return switch (current) {
            case PENDING -> next == OrderStatus.WAIT_SHIPMENT || next == OrderStatus.CANCELLED;
            case WAIT_SHIPMENT -> next == OrderStatus.SHIPPING || next == OrderStatus.CANCELLED;
            case SHIPPING -> next == OrderStatus.COMPLETED;
            case COMPLETED, CANCELLED -> false;
        };
    }
}