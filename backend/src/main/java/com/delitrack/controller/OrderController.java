package com.delitrack.controller;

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

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @Autowired
    private PaymentService paymentService;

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

    // status update endpoints
    @PutMapping("/{orderId}/status")
    @PreAuthorize("hasRole('OWNER') or hasRole('DELIVERY') or hasRole('ADMIN')")
    public ResponseEntity<OrderDTO> updateOrderStatus(@PathVariable Long orderId,
            @RequestParam Order.OrderStatus status) {
        return ResponseEntity.ok(orderService.updateOrderStatus(orderId, status));
    }
}
