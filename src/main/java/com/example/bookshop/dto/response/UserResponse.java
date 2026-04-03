package com.example.bookshop.dto.response;

import java.time.LocalDate;

import com.example.bookshop.enums.Role;

import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.FieldDefaults;

@Data
@NoArgsConstructor
@AllArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE)
public class UserResponse {
    String id;
    String email;
    String phone;
    String firstName;
    String lastName;
    String gender;
    LocalDate dob;
    Role role;
}
