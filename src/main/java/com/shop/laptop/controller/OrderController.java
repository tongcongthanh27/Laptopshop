package com.shop.laptop.controller;

import com.shop.laptop.entity.*;
import com.shop.laptop.repository.*;
import com.shop.laptop.security.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private OrderItemRepository orderItemRepository;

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

    @PostMapping
    @Transactional
    public ResponseEntity<?> createOrder() {
        User user = getCurrentUser();
        List<CartItem> cartItems = cartItemRepository.findByUserId(user.getId());

        if (cartItems.isEmpty()) {
            return ResponseEntity.badRequest().body("Cart is empty");
        }

        double totalAmount = 0;
        List<OrderItem> orderItems = new ArrayList<>();
        
        // Validate inventory
        for (CartItem cartItem : cartItems) {
            Product product = cartItem.getProduct();
            if (product.getQuantity() < cartItem.getQuantity()) {
                return ResponseEntity.badRequest().body("Not enough inventory for product: " + product.getName());
            }
            totalAmount += product.getPrice() * cartItem.getQuantity();
        }

        Order order = Order.builder()
                .user(user)
                .status(OrderStatus.PENDING)
                .totalAmount(totalAmount)
                .build();
        
        Order savedOrder = orderRepository.save(order);

        for (CartItem cartItem : cartItems) {
            Product product = cartItem.getProduct();
            // Deduct inventory and add to sold
            product.setQuantity(product.getQuantity() - cartItem.getQuantity());
            product.setSold(product.getSold() + cartItem.getQuantity());
            productRepository.save(product);

            OrderItem orderItem = OrderItem.builder()
                    .order(savedOrder)
                    .product(product)
                    .quantity(cartItem.getQuantity())
                    .price(product.getPrice())
                    .build();
            orderItemRepository.save(orderItem);
            orderItems.add(orderItem);
        }

        // Clear cart
        cartItemRepository.deleteByUserId(user.getId());

        savedOrder.setItems(orderItems);
        return ResponseEntity.ok(savedOrder);
    }

    @GetMapping
    public ResponseEntity<List<Order>> getOrders() {
        User user = getCurrentUser();
        if (user.getRole() == Role.ADMIN) {
            return ResponseEntity.ok(orderRepository.findAll());
        }
        return ResponseEntity.ok(orderRepository.findByUserId(user.getId()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getOrderById(@PathVariable Long id) {
        User user = getCurrentUser();
        Optional<Order> orderOpt = orderRepository.findById(id);

        if (orderOpt.isPresent()) {
            Order order = orderOpt.get();
            if (user.getRole() == Role.ADMIN || order.getUser().getId().equals(user.getId())) {
                return ResponseEntity.ok(order);
            }
            return ResponseEntity.status(403).body("Access denied");
        }
        return ResponseEntity.notFound().build();
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateOrderStatus(@PathVariable Long id, @RequestParam OrderStatus status) {
        return orderRepository.findById(id).map(order -> {
            order.setStatus(status);
            orderRepository.save(order);
            return ResponseEntity.ok(order);
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    @Transactional
    public ResponseEntity<?> cancelOrder(@PathVariable Long id) {
        User user = getCurrentUser();
        Optional<Order> orderOpt = orderRepository.findById(id);

        if (orderOpt.isPresent()) {
            Order order = orderOpt.get();
            if (user.getRole() == Role.ADMIN || order.getUser().getId().equals(user.getId())) {
                if (order.getStatus() == OrderStatus.PENDING || order.getStatus() == OrderStatus.CONFIRMED) {
                    order.setStatus(OrderStatus.CANCELLED);
                    
                    // Revert inventory
                    for (OrderItem item : order.getItems()) {
                        Product product = item.getProduct();
                        product.setQuantity(product.getQuantity() + item.getQuantity());
                        product.setSold(product.getSold() - item.getQuantity());
                        productRepository.save(product);
                    }
                    
                    orderRepository.save(order);
                    return ResponseEntity.ok("Order cancelled successfully");
                } else {
                    return ResponseEntity.badRequest().body("Order cannot be cancelled in its current status");
                }
            }
            return ResponseEntity.status(403).body("Access denied");
        }
        return ResponseEntity.notFound().build();
    }
}
