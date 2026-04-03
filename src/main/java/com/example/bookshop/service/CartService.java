package com.example.bookshop.service;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.example.bookshop.dto.request.CartItemUpdateRequest;
import com.example.bookshop.dto.request.CartRequest;
import com.example.bookshop.dto.response.CartResponse;
import com.example.bookshop.entity.Cart;
import com.example.bookshop.entity.CartItem;
import com.example.bookshop.mapper.CartMapper;
import com.example.bookshop.repository.BookRepository;
import com.example.bookshop.repository.CartItemRepository;
import com.example.bookshop.repository.CartRepository;
import com.example.bookshop.repository.UserRepository;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class CartService {
    
    CartRepository cartRepository;
    CartItemRepository cartItemRepository;
    BookRepository bookRepository;
    UserRepository userRepository;
    CartMapper cartMapper;

    public CartResponse addToCart(CartRequest request) {
        String userId = SecurityContextHolder
                    .getContext()
                    .getAuthentication()
                    .getName();
        Cart cart = cartRepository.findByUserId(userId)
                .orElseGet(() -> {
                    Cart newCart = new Cart();
                    newCart.setUser(userRepository.findById(userId).orElseThrow());
                    return cartRepository.save(newCart);
                });
        String bookId = request.getBookId();
        var cartItem = cartItemRepository
                .findByCartIdAndBookId(cart.getId(), bookId);

        if (cartItem.isPresent()) {
            CartItem item = cartItem.get();
            item.setQuantity(item.getQuantity() + 1);
            cartItemRepository.save(item);
        } else {
            CartItem item = CartItem.builder()
                    .cart(cart)
                    .book(bookRepository.findById(bookId).orElseThrow())
                    .quantity(1)
                    .build();
            
                    cartItemRepository.save(item);
        }
        return cartMapper.toCartResponse(cart);
    }
    public CartResponse getMyCart() {

        String userId = SecurityContextHolder
                    .getContext()
                    .getAuthentication()
                    .getName();

        Cart cart = cartRepository.findByUserId(userId)
                .orElseGet(() -> {
                    Cart newCart = new Cart();
                    newCart.setUser(userRepository.findById(userId).orElseThrow());
                    return cartRepository.save(newCart);
                });
        
        return cartMapper.toCartResponse(cart);
    }
    public void removeCartItem(String cartItemId) {
        String userId = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();

        CartItem item = cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new RuntimeException("CartItem not found"));

        if (!item.getCart().getUser().getId().equals(userId)){
            throw new RuntimeException("Not your cart item");
        }

        cartItemRepository.delete(item);
    }

    public CartResponse updateCartItem(CartItemUpdateRequest request){

    CartItem cartItem = cartItemRepository.findById(request.getId())
            .orElseThrow(() -> new RuntimeException("Cart item not found"));

    cartItem.setQuantity(cartItem.getQuantity() + request.getQuantity());
    cartItemRepository.save(cartItem);

    Cart cart = cartItem.getCart();

    return cartMapper.toCartResponse(cart);
}
}
