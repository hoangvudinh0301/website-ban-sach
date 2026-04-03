package com.example.bookshop.dto.response;

import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.FieldDefaults;

@Data
@NoArgsConstructor
@AllArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE)

public class UserAddressResponse {
    String id;
    String name;
    String phone;
    String province;
    String district;
    String ward;
    String specificAddress;
}
