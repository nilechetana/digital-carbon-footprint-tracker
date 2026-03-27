package com.carbontracker.notifications;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final MessagingService messagingService;

    public NotificationController(MessagingService messagingService) {
        this.messagingService = messagingService;
    }

    @PostMapping("/send")
    public ResponseEntity<?> send(@RequestBody Map<String, String> body) {
        String token = body.get("token");
        String title = body.getOrDefault("title", "Notification");
        String message = body.getOrDefault("message", "Hello from Carbon Tracker");
        if (token == null || token.isEmpty()) return ResponseEntity.badRequest().body("token is required");
        String res = messagingService.sendToToken(token, title, message);
        return ResponseEntity.ok(Map.of("result", res));
    }
}
