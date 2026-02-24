package com.delitrack.dto.response;

import com.delitrack.entity.Order;
import com.delitrack.entity.Payment;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
public class OrderDTO {
    private Long id;
    private Long customerId;
    private Long restaurantId;
    private Long deliveryPartnerId;
    private Long deliveryAddressId;
    private Double totalAmount;
    private Order.OrderStatus status;
    private LocalDateTime createdAt;

    // Payment specific elements from joined structure
    private Payment.PaymentStatus paymentStatus;
    private Payment.PaymentMethod paymentMethod;
    private String transactionId;

    private List<OrderItemDTO> orderItems;
}
