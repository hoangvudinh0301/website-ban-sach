package com.example.bookshop.dto.request;

import java.time.LocalDate;
import java.util.List;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.FieldDefaults;

@Data
@NoArgsConstructor
@AllArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE)
public class UserCreateRequest {
    
    @Email(message = "EMAIL_INVALID")
    @NotBlank(message = "INPUT_REQUIRED")
    String email;
    @Size(min = 8, message = "INVALID_PASSWORD")
    String password;
    String phone;
    String firstName;
    String lastName;
    LocalDate dob;
    String gender;
    List<UserAddressCreateRequest> addresses;
}
