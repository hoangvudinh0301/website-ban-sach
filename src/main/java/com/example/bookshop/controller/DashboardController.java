package com.example.bookshop.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.bookshop.dto.response.RevenueResponse;
import com.example.bookshop.enums.OrderStatus;
import com.example.bookshop.service.DashBoardService;
import com.example.bookshop.service.OrderService;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;


@RestController
@RequestMapping("/admin")
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class DashboardController {
    DashBoardService dashBoardService;
    @GetMapping("/dashboard")
    public ResponseEntity<?> getDashboard() {
        return ResponseEntity.ok(dashBoardService.getOverview());
    }
    @GetMapping("/revenue/{year}")
    public List<RevenueResponse> getRevenue(@PathVariable("year") int year){
        return dashBoardService.getRevenueByYear(year);
    }
}
