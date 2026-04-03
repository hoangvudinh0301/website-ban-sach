package com.example.bookshop.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.bookshop.dto.response.RevenueResponse;
import com.example.bookshop.entity.Order;
import com.example.bookshop.enums.OrderStatus;

@Repository
public interface OrderRepository extends JpaRepository<Order, String>{
    Optional<Order> findById(String id);
    List<Order> findByUserId(String userId);
    @Query("""
        SELECT COALESCE(SUM(o.total), 0)
        FROM Order o
        WHERE o.status = 'COMPLETED'
    """)
    Long getTotalRevenue();
    long countByStatus(OrderStatus orderStatus);

    @Query("""
        SELECT new com.example.bookshop.dto.response.RevenueResponse(
            MONTH(o.createdAt),
            SUM(o.total)
        )
        FROM Order o
        WHERE YEAR(o.createdAt) = :year
        AND o.status = 'COMPLETED'
        GROUP BY MONTH(o.createdAt)
        ORDER BY MONTH(o.createdAt)
    """)
    List<RevenueResponse> getRevenueByYear(@Param("year") int year);
}
