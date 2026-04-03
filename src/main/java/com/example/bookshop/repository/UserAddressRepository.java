package com.example.bookshop.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.bookshop.entity.UserAddress;
import java.util.List;
import java.util.Optional;


@Repository
public interface UserAddressRepository extends JpaRepository<UserAddress, String>{
    List<UserAddress> findByUserId(String userId);
    Optional<UserAddress> findById(String id);
    boolean existsById(String addressId);
}
