package com.example.bookshop.dto.response;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;


import com.example.bookshop.enums.OrderStatus;

import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.FieldDefaults;

@Data
@NoArgsConstructor
@AllArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE)
public class OrderResponse {
    
    String id;

    String userId;

    String receiverName;
    String phone;
    String specificAddress;
    String ward;
    String district;
    String province;

    BigDecimal total;
    BigDecimal shippingFee;

    OrderStatus status;
    String payMethod;
    String note;

    List<OrderItemResponse> orderItems;
    
    LocalDateTime createdAt;
}
