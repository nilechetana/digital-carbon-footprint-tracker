package com.carbontracker.notifications;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class NotificationScheduler {

    private static final Logger logger = LoggerFactory.getLogger(NotificationScheduler.class);

    public NotificationScheduler(MessagingService messagingService) {
        // messagingService injected but not currently used
    }

    // Placeholder daily summary at 18:00 server time
    @Scheduled(cron = "0 0 18 * * *")
    public void sendDailySummaries() {
        // In a full implementation, query users' device tokens and send personalized summaries.
        logger.info("NotificationScheduler triggered: would send daily summaries to users (not implemented).");
    }
}
