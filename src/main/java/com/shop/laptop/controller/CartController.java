package com.shop.laptop.controller;

import com.shop.laptop.dto.request.CartRequest;
import com.shop.laptop.entity.CartItem;
import com.shop.laptop.entity.Product;
import com.shop.laptop.entity.User;
import com.shop.laptop.repository.CartItemRepository;
import com.shop.laptop.repository.ProductRepository;
import com.shop.laptop.repository.UserRepository;
import com.shop.laptop.security.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/cart")
public class CartController {

    @Autowired
    private CartItemRepository cartItemRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private UserRepository userRepository;

    private User getCurrentUser() {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return userRepository.findById(userDetails.getId()).orElseThrow();
    }

    @GetMapping
    public ResponseEntity<List<CartItem>> getCartItems() {
        User user = getCurrentUser();
        List<CartItem> cartItems = cartItemRepository.findByUserId(user.getId());
        return ResponseEntity.ok(cartItems);
    }

    @PostMapping("/add")
    public ResponseEntity<?> addToCart(@RequestBody CartRequest request) {
        User user = getCurrentUser();
        Optional<Product> productOpt = productRepository.findById(request.getProductId());

        if (productOpt.isEmpty()) {
            return ResponseEntity.badRequest().body("Product not found");
        }
        Product product = productOpt.get();

        Optional<CartItem> cartItemOpt = cartItemRepository.findByUserIdAndProductId(user.getId(), product.getId());
        if (cartItemOpt.isPresent()) {
            CartItem cartItem = cartItemOpt.get();
            cartItem.setQuantity(cartItem.getQuantity() + request.getQuantity());
            cartItemRepository.save(cartItem);
            return ResponseEntity.ok(cartItem);
        } else {
            CartItem newItem = CartItem.builder()
                    .user(user)
                    .product(product)
                    .quantity(request.getQuantity())
                    .build();
            cartItemRepository.save(newItem);
            return ResponseEntity.ok(newItem);
        }
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateCartItem(@PathVariable Long id, @RequestBody CartRequest request) {
        User user = getCurrentUser();
        Optional<CartItem> cartItemOpt = cartItemRepository.findById(id);

        if (cartItemOpt.isPresent() && cartItemOpt.get().getUser().getId().equals(user.getId())) {
            CartItem cartItem = cartItemOpt.get();
            if (request.getQuantity() <= 0) {
                cartItemRepository.delete(cartItem);
                return ResponseEntity.ok("Item removed from cart");
            } else {
                cartItem.setQuantity(request.getQuantity());
                cartItemRepository.save(cartItem);
                return ResponseEntity.ok(cartItem);
            }
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/remove/{id}")
    public ResponseEntity<?> removeFromCart(@PathVariable Long id) {
        User user = getCurrentUser();
        Optional<CartItem> cartItemOpt = cartItemRepository.findById(id);

        if (cartItemOpt.isPresent() && cartItemOpt.get().getUser().getId().equals(user.getId())) {
            cartItemRepository.delete(cartItemOpt.get());
            return ResponseEntity.ok("Item removed from cart");
        }
        return ResponseEntity.notFound().build();
    }
}
