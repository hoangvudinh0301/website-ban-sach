package com.example.bookshop.service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Sort;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.example.bookshop.dto.request.OrderCreateRequest;
import com.example.bookshop.dto.response.OrderResponse;
import com.example.bookshop.dto.response.RevenueResponse;
import com.example.bookshop.entity.Book;
import com.example.bookshop.entity.CartItem;
import com.example.bookshop.entity.Order;
import com.example.bookshop.entity.OrderItem;
import com.example.bookshop.entity.UserAddress;
import com.example.bookshop.enums.OrderStatus;
import com.example.bookshop.exception.AppException;
import com.example.bookshop.exception.ErrorCode;
import com.example.bookshop.mapper.OrderMapper;
import com.example.bookshop.repository.CartItemRepository;
import com.example.bookshop.repository.OrderRepository;
import com.example.bookshop.repository.UserAddressRepository;
import com.example.bookshop.repository.UserRepository;
import com.example.bookshop.validation.OrderStatusValidator;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class OrderService {
    
    OrderRepository orderRepository;
    CartItemRepository cartItemRepository;
    OrderMapper orderMapper;
    UserRepository userRepository;
    UserAddressRepository userAddressRepository;

    public OrderResponse createOrder(OrderCreateRequest request) {
        
        String userId = SecurityContextHolder
                    .getContext()
                    .getAuthentication()
                    .getName();

        Order order = orderMapper.toOrder(request);
        order.setIsPaid(false);
        UserAddress address = userAddressRepository.findById(request.getAddressId())
        .orElseThrow(() -> new AppException(ErrorCode.ADDRESS_NOT_EXISTED));
        order.setReceiverName(address.getName());
        order.setPhone(address.getPhone());
        order.setSpecificAddress(address.getSpecificAddress());
        order.setWard(address.getWard());
        order.setDistrict(address.getDistrict());
        order.setProvince(address.getProvince());

        order.setUser(userRepository.findById(userId)
                    .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_EXISTED)));

        BigDecimal total = BigDecimal.ZERO;
        
        List<CartItem> cartItems = cartItemRepository.findAllById(request.getCartItemIds());

        if (cartItems.isEmpty()) {
            throw new AppException(ErrorCode.CART_EMPTY); 
        }

        List<OrderItem> orderItems = new ArrayList<>();
        for (CartItem cartItem : cartItems) {

            Book book = cartItem.getBook();

            if (book.getStock() < cartItem.getQuantity()) {
                throw new AppException(ErrorCode.OUT_OF_STOCK);
            }
            
            book.setStock(book.getStock() - cartItem.getQuantity());

            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setBook(book);
            orderItem.setBookName(book.getName());
            orderItem.setBookImage(book.getImages().get(0).getImageUrl());
            BigDecimal price = book.getPrice();

            BigDecimal discount = book.getDiscount() != null 
                    ? book.getDiscount() 
                    : BigDecimal.ZERO;

            BigDecimal finalPrice = price.subtract(
                    price.multiply(discount).divide(BigDecimal.valueOf(100))
            );

            orderItem.setPrice(finalPrice);
            
            orderItem.setQuantity(cartItem.getQuantity());

            BigDecimal itemTotal = finalPrice
                    .multiply(BigDecimal.valueOf(cartItem.getQuantity()));
            
            total = total.add(itemTotal);

            orderItems.add(orderItem);
        }

        order.setOrderItems(orderItems);
        order.setTotal(total);
        order.setShippingFee(BigDecimal.valueOf(30000));
        order.setStatus(OrderStatus.PENDING);
        
        Order savedOrder = orderRepository.save(order);
    
        return orderMapper.toOrderResponse(savedOrder);
    }
    @PreAuthorize("hasAnyRole('STAFF','ADMIN')")
    public List<OrderResponse> getOrders() {
        return orderRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt")).stream().map(orderMapper::toOrderResponse).toList();
    }
    public OrderResponse getOrder(String orderId) {
        return orderMapper.toOrderResponse(orderRepository.findById(orderId)
                        .orElseThrow(() -> new AppException(ErrorCode.ORDER_NOT_FOUND)));
                        
    }
    public List<OrderResponse> getMyOrders() {
        String userId = SecurityContextHolder
                    .getContext()
                    .getAuthentication()
                    .getName();
        return orderRepository.findByUserId(userId).stream().map(orderMapper::toOrderResponse).toList();
    }
    @PreAuthorize("hasAnyRole('STAFF','ADMIN')")
    public OrderResponse togglePayStatus(String orderId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new AppException(ErrorCode.REVIEW_NOT_EXISTED));

        order.setIsPaid(!order.getIsPaid());
        return orderMapper.toOrderResponse(orderRepository.save(order));
    }
    @PreAuthorize("hasAnyRole('STAFF','ADMIN')")
    public OrderResponse updateStatus(String orderId, OrderStatus newStatus) {

        Order order = orderRepository.findById(orderId)
                        .orElseThrow(() -> new AppException(ErrorCode.ORDER_NOT_FOUND));

        OrderStatus current = order.getStatus();



        if (newStatus == OrderStatus.COMPLETED) {

            for (OrderItem orderItem : order.getOrderItems()) {
                Book book = orderItem.getBook();
                Long sold = Optional.ofNullable(book .getSold()).orElse(0L);
                book.setSold(sold + orderItem.getQuantity());
            }

        }

        if (!OrderStatusValidator.isValidTransition(current, newStatus)) {
            throw new AppException(ErrorCode.INVALID_STATUS);
        }

        order.setStatus(newStatus);

        return orderMapper.toOrderResponse(orderRepository.save(order));
    }
    public OrderResponse cancelOrder(String orderId) {

        String userId = SecurityContextHolder
            .getContext()
            .getAuthentication()
            .getName();

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new AppException(ErrorCode.ORDER_NOT_FOUND));
        
        if (!order.getUser().getId().equals(userId)) {
            throw new AppException(ErrorCode.USER_NOT_EXISTED);
        }

        if (order.getStatus() != OrderStatus.PENDING) {
            throw new AppException(ErrorCode.NOT_CANCEL);
        }

        order.setStatus(OrderStatus.CANCELLED);

        return orderMapper.toOrderResponse(orderRepository.save(order));
    }
}
