package com.example.bookshop.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.bookshop.dto.request.OrderCreateRequest;
import com.example.bookshop.dto.request.OrderStatusUpdate;
import com.example.bookshop.dto.response.ApiResponse;
import com.example.bookshop.dto.response.OrderResponse;
import com.example.bookshop.dto.response.ReviewResponse;
import com.example.bookshop.service.OrderService;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;




@RestController()
@RequestMapping("/orders")
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class OrderController {
    
    OrderService orderService;

    @PostMapping("/checkout")
    public ApiResponse<OrderResponse> checkout(@RequestBody OrderCreateRequest request) {
        OrderResponse result = orderService.createOrder(request);
        return ApiResponse.<OrderResponse>builder()
                        .result(result)
                        .build();
    }

    @GetMapping("/my-order")
    public ApiResponse<List<OrderResponse>> myOrder() {
        return ApiResponse.<List<OrderResponse>>builder()
                        .result(orderService.getMyOrders())
                        .build();
    }
    @GetMapping()
    public ApiResponse<List<OrderResponse>> getOrders() {
        return ApiResponse.<List<OrderResponse>>builder()
                        .result(orderService.getOrders())
                        .build();
    }
    @GetMapping("/{orderId}")
    public ApiResponse<OrderResponse> getOrder(@PathVariable("orderId") String orderId) {
        return ApiResponse.<OrderResponse>builder()
                        .result(orderService.getOrder(orderId))
                        .build();
    }
    
    @PutMapping("/{orderId}/status")
    public ApiResponse<OrderResponse> updateStatus(@PathVariable("orderId") String orderId, @RequestBody OrderStatusUpdate requset) {
        OrderResponse result = orderService.updateStatus(orderId, requset.getOrderStatus());
        return ApiResponse.<OrderResponse>builder()
                        .result(result)
                        .build();
    }
    @PutMapping("/{orderId}/cancel")
    public ApiResponse<OrderResponse> cancelOrder(@PathVariable("orderId") String orderId) {
        OrderResponse result = orderService.cancelOrder(orderId);
        return ApiResponse.<OrderResponse>builder()
                        .result(result)
                        .build();
    }
    @PutMapping("/{orderId}/paid")
    public ApiResponse<OrderResponse> updateVisibility(@PathVariable("orderId") String orderId) {
        return ApiResponse.<OrderResponse>builder()
                        .result(orderService.togglePayStatus(orderId))
                        .build();
    }
}
