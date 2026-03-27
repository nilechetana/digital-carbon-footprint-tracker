package com.carbontracker.notifications;

import com.google.firebase.messaging.FirebaseMessaging;
import com.google.firebase.messaging.Message;
import com.google.firebase.messaging.Notification;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class MessagingService {

    private static final Logger logger = LoggerFactory.getLogger(MessagingService.class);

    public String sendToToken(String token, String title, String body) {
        try {
            Message message = Message.builder()
                    .setToken(token)
                    .setNotification(Notification.builder().setTitle(title).setBody(body).build())
                    .build();
            String response = FirebaseMessaging.getInstance().send(message);
            logger.info("FCM message sent: {}", response);
            return response;
        } catch (Exception ex) {
            logger.error("Failed to send FCM message", ex);
            throw new RuntimeException(ex);
        }
    }

    public String sendToTopic(String topic, String title, String body) {
        try {
            Message message = Message.builder()
                    .setTopic(topic)
                    .setNotification(Notification.builder().setTitle(title).setBody(body).build())
                    .build();
            String response = FirebaseMessaging.getInstance().send(message);
            logger.info("FCM topic message sent: {}", response);
            return response;
        } catch (Exception ex) {
            logger.error("Failed to send FCM topic message", ex);
            throw new RuntimeException(ex);
        }
    }
}
