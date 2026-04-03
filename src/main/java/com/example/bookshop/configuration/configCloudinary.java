package com.example.bookshop.configuration;

import java.util.HashMap;
import java.util.Map;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.cloudinary.Cloudinary;

@Configuration
public class configCloudinary {
    
    @Bean
    public Cloudinary configKey() {
        Map<String, String> config = new HashMap<>();
        config.put("cloud_name", "dbrlxnwfu"); // Tên khóa bắt buộc là "cloud_name"
        config.put("api_key", "568692511917565"); // Tên khóa bắt buộc là "api_key"
        config.put("api_secret", "gtXTSpzR4iCJ4SfAOio_Qi3wGAQ"); // Tên khóa bắt buộc là "api_secret"
        return new Cloudinary(config);
    }
}
