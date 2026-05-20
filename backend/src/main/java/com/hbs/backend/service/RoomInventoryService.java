package com.hbs.backend.service;

import com.hbs.backend.model.Room;
import com.hbs.backend.repository.RoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.locks.ReentrantLock;

/**
 * Service to manage room availability with atomic operations.
 * Prevents double-booking through synchronized access.
 */
@Service
public class RoomInventoryService {

    @Autowired
    private RoomRepository roomRepository;

    // Lock map to ensure atomic operations per room
    private final ConcurrentHashMap<String, ReentrantLock> roomLocks = new ConcurrentHashMap<>();

    /**
     * Get or create a lock for a specific room
     */
    private ReentrantLock getLockForRoom(String roomId) {
        return roomLocks.computeIfAbsent(roomId, k -> new ReentrantLock());
    }

    /**
     * Check if a room is available for the given date range
     */
    public boolean isRoomAvailable(String roomId, LocalDate checkIn, LocalDate checkOut) {
        Room room = roomRepository.findById(roomId)
                .orElseThrow(() -> new IllegalArgumentException("Room not found: " + roomId));

        // Basic availability check - room must be marked as available
        // In a production system, you'd also check against existing bookings
        return room.getIsAvailable() != null && room.getIsAvailable();
    }

    /**
     * Atomically reserve a room for booking
     * Returns true if successful, false if room is not available
     */
    @Transactional
    public boolean reserveRoom(String roomId, LocalDate checkIn, LocalDate checkOut) {
        ReentrantLock lock = getLockForRoom(roomId);
        lock.lock();

        try {
            Room room = roomRepository.findById(roomId)
                    .orElseThrow(() -> new IllegalArgumentException("Room not found: " + roomId));

            // Check availability
            if (room.getIsAvailable() == null || !room.getIsAvailable()) {
                return false;
            }

            // Reserve the room (mark as unavailable)
            room.setIsAvailable(false);
            roomRepository.save(room);

            System.out.println("Room " + roomId + " reserved for " + checkIn + " to " + checkOut);
            return true;

        } finally {
            lock.unlock();
        }
    }

    /**
     * Release a room back to inventory
     */
    @Transactional
    public void releaseRoom(String roomId, LocalDate checkIn, LocalDate checkOut) {
        ReentrantLock lock = getLockForRoom(roomId);
        lock.lock();

        try {
            Room room = roomRepository.findById(roomId)
                    .orElseThrow(() -> new IllegalArgumentException("Room not found: " + roomId));

            room.setIsAvailable(true);
            roomRepository.save(room);

            System.out.println("Room " + roomId + " released back to inventory");

        } finally {
            lock.unlock();
        }
    }

    /**
     * Get all available rooms
     */
    public List<Room> getAvailableRooms() {
        return roomRepository.findAll().stream()
                .filter(room -> room.getIsAvailable() != null && room.getIsAvailable())
                .toList();
    }

    /**
     * Batch check availability for multiple rooms
     */
    public boolean checkBulkAvailability(List<String> roomIds, LocalDate checkIn, LocalDate checkOut) {
        return roomIds.stream()
                .allMatch(roomId -> isRoomAvailable(roomId, checkIn, checkOut));
    }
}
