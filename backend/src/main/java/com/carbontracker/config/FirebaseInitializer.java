package com.carbontracker.config;

import com.google.auth.oauth2.GoogleCredentials;
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.annotation.PostConstruct;
import java.io.FileInputStream;
import java.io.InputStream;

@Component
public class FirebaseInitializer {

    private static final Logger logger = LoggerFactory.getLogger(FirebaseInitializer.class);

    @Value("${app.firebase.serviceAccountPath:}")
    private String serviceAccountPath;

    @PostConstruct
    public void init() {
        try {
            if (serviceAccountPath == null || serviceAccountPath.isEmpty()) {
                logger.warn("Firebase service account path not configured (app.firebase.serviceAccountPath). Firebase will not be initialized.");
                return;
            }

            InputStream serviceAccount = null;
            try {
                serviceAccount = new FileInputStream(serviceAccountPath);
            } catch (Exception e) {
                logger.error("Failed to open Firebase service account file at {}", serviceAccountPath, e);
                throw new IllegalStateException("Unable to open Firebase service account file: " + serviceAccountPath, e);
            }

            FirebaseOptions options = FirebaseOptions.builder()
                    .setCredentials(GoogleCredentials.fromStream(serviceAccount))
                    .build();

            FirebaseApp.initializeApp(options);
            logger.info("Firebase initialized successfully.");
        } catch (Exception ex) {
            logger.error("Error initializing Firebase", ex);
            throw new IllegalStateException("Error initializing Firebase", ex);
        }
    }
}
