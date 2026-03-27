package com.delitrack.controller;

import com.delitrack.dto.request.CreateOrderRequest;
import com.delitrack.dto.response.OrderDTO;
import com.delitrack.entity.Order;
import com.delitrack.service.OrderService;
import com.delitrack.service.PaymentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.delitrack.entity.OrderStatus; // Added this import

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @Autowired
    private PaymentService paymentService;

    @PostMapping
    @PreAuthorize("hasRole('CUSTOMER')")
    public ResponseEntity<OrderDTO> createOrder(@RequestBody CreateOrderRequest request) {
        return ResponseEntity.ok(orderService.createOrder(request));
    }

    @GetMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<OrderDTO> getOrderById(@PathVariable Long id) {
        return ResponseEntity.ok(orderService.getOrderById(id));
    }

    // customer routes
    @GetMapping("/customer/{customerId}")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<Page<OrderDTO>> getCustomerOrders(@PathVariable Long customerId, Pageable pageable) {
        return ResponseEntity.ok(orderService.getCustomerOrders(customerId, pageable));
    }

    // restaurant routes
    @GetMapping("/restaurant/{restaurantId}")
    @PreAuthorize("hasRole('OWNER') or hasRole('ADMIN')")
    public ResponseEntity<Page<OrderDTO>> getRestaurantOrders(@PathVariable Long restaurantId, Pageable pageable) {
        return ResponseEntity.ok(orderService.getRestaurantOrders(restaurantId, pageable));
    }

    // delivery routes
    @GetMapping("/available")
    @PreAuthorize("hasRole('DELIVERY') or hasRole('ADMIN')")
    public ResponseEntity<Page<OrderDTO>> getAvailableOrders(Pageable pageable) {
        return ResponseEntity.ok(orderService.getAvailableOrders(pageable));
    }

    @GetMapping("/delivery/{deliveryId}")
    @PreAuthorize("hasRole('DELIVERY') or hasRole('ADMIN')")
    public ResponseEntity<Page<OrderDTO>> getDeliveryOrders(@PathVariable Long deliveryId, Pageable pageable) {
        return ResponseEntity.ok(orderService.getDeliveryOrders(deliveryId, pageable));
    }

    // status update endpoints
    @PutMapping("/{orderId}/status")
    @PreAuthorize("hasRole('OWNER') or hasRole('DELIVERY') or hasRole('ADMIN')")
    public ResponseEntity<OrderDTO> updateOrderStatus(@PathVariable Long orderId,
            @RequestParam com.delitrack.entity.OrderStatus status,
            org.springframework.security.core.Authentication authentication) {
        try {
            com.delitrack.security.UserDetailsImpl userDetails = (com.delitrack.security.UserDetailsImpl) authentication
                    .getPrincipal();
            return ResponseEntity.ok(orderService.updateOrderStatus(orderId, status, userDetails.getEmail()));
        } catch (Exception e) {
            System.err.println("UPDATE STATUS ERROR: " + e.getMessage());
            e.printStackTrace();
            throw e;
        }
    }
}
