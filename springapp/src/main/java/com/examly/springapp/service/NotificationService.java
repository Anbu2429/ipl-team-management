package com.examly.springapp.service;

import com.examly.springapp.model.Notification;
import com.examly.springapp.repository.NotificationRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;

    public NotificationService(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    // ✅ Get all notifications (latest first)
    public List<Notification> getAllNotifications() {
        return notificationRepository.findAllByOrderByTimestampDesc();
    }

    // ✅ Get a single notification by ID
    public Notification getNotificationById(Long id) {
        return notificationRepository.findById(id).orElse(null);
    }

    // ✅ Save a new notification
    public Notification saveNotification(Notification notification) {
        if (notification.getType() == null || notification.getType().trim().isEmpty()) {
            notification.setType("Info");
        }
        if (notification.getTimestamp() == null) {
            notification.setTimestamp(java.time.LocalDateTime.now());
        }
        return notificationRepository.save(notification);
    }

    // ✅ Update an existing notification
    public Notification updateNotification(Long id, Notification notification) {
        Optional<Notification> existingNotification = notificationRepository.findById(id);
        if (existingNotification.isPresent()) {
            Notification existing = existingNotification.get();
            existing.setMessage(notification.getMessage());
            existing.setType(notification.getType() != null ? notification.getType() : existing.getType());
            // Optionally update more fields here
            return notificationRepository.save(existing);
        } else {
            return null;
        }
    }

    // ✅ Mark as read
    public Notification markAsRead(Long id) {
        Optional<Notification> notificationOpt = notificationRepository.findById(id);
        if (notificationOpt.isPresent()) {
            Notification notification = notificationOpt.get();
            notification.setRead(true);
            return notificationRepository.save(notification);
        }
        return null;
    }

    // ✅ Delete a notification
    public boolean deleteNotification(Long id) {
        if (notificationRepository.existsById(id)) {
            notificationRepository.deleteById(id);
            return true;
        }
        return false;
    }
}