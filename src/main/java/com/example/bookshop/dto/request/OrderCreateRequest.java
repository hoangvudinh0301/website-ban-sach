package com.example.bookshop.dto.request;


import java.util.List;


import jakarta.persistence.Column;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.FieldDefaults;

@Data
@NoArgsConstructor
@AllArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE)
public class OrderCreateRequest {

    String addressId;

    @Column(columnDefinition = "TEXT")
    String note;
    String payMethod;
    List<String> cartItemIds;
}
