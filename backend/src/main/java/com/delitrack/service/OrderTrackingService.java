package com.delitrack.service;

import com.delitrack.dto.response.OrderDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

@Service
public class OrderTrackingService {

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    public void broadcastOrderStatus(OrderDTO order) {
        // Send order status to specific `/topic/orders/{id}`
        messagingTemplate.convertAndSend("/topic/orders/" + order.getId(), order);
    }
}
