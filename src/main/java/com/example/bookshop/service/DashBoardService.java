package com.example.bookshop.service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.example.bookshop.dto.response.RevenueResponse;
import com.example.bookshop.enums.OrderStatus;
import com.example.bookshop.enums.Role;
import com.example.bookshop.repository.BookRepository;
import com.example.bookshop.repository.CategoryRepository;
import com.example.bookshop.repository.OrderRepository;
import com.example.bookshop.repository.PublisherRepository;
import com.example.bookshop.repository.UserRepository;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)

public class DashBoardService {
    OrderRepository orderRepository;
    UserRepository userRepository;
    BookRepository bookRepository;
    CategoryRepository categoryRepository;
    PublisherRepository publisherRepository;
    public Map<String, Object> getOverview() {


        Map<String, Object> data = new HashMap<>();

        data.put("totalOrders", orderRepository.count());
        data.put("newOrders", orderRepository.countByStatus(OrderStatus.PENDING));
        data.put("totalUsers", userRepository.count());
        data.put("totalProducts", bookRepository.count());
        data.put("totalCategories", categoryRepository.count());
        data.put("totalPublisheres", publisherRepository.count());
        data.put("totalRevenue", orderRepository.getTotalRevenue());
        data.put("totalCustomers", userRepository.countByRole(Role.USER));
        data.put("totalStaffs", userRepository.countByRole(Role.STAFF));
        return data;
    }
    public List<RevenueResponse> getRevenueByYear(int year) {

        List<RevenueResponse> data = orderRepository.getRevenueByYear(year);

        Map<Integer, BigDecimal> revenueMap = new HashMap<>();

        for (RevenueResponse r : data) {
            revenueMap.put(r.getMonth(), r.getRevenue());
        }

        List<RevenueResponse> result = new ArrayList<>();

        for(int i = 1; i <= 12; i++){
            result.add(new RevenueResponse(
                    i,
                    revenueMap.getOrDefault(i, BigDecimal.ZERO)
            ));
        }

        return result;
    }
}
