package com.hbs.backend.controller;

import com.hbs.backend.dto.RoomRequest;
import com.hbs.backend.dto.RoomDetailsResponse;
import com.hbs.backend.dto.RoomResponse;
import com.hbs.backend.factory.RoomServiceFactory;
import com.hbs.backend.service.IRoomService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile; // <--- CRUCIAL SPRING IMPORT

import java.util.List;

@RestController
@RequestMapping("/api/rooms")
@CrossOrigin(origins = {"http://localhost:3000"})
public class RoomController {

    private final IRoomService roomService;

    public RoomController(RoomServiceFactory factory) {
        System.out.println("[RoomController] Manually getting service from factory");
        this.roomService = factory.createRoomService();
    }

    @GetMapping
    public ResponseEntity<List<RoomResponse>> getAllRooms() {
        return ResponseEntity.ok(roomService.getAllRooms());
    }

    @GetMapping("/{id}/details")
    public ResponseEntity<?> getRoomDetails(@PathVariable String id) {
        return ResponseEntity.ok(roomService.getRoomDetails(id));
    }

    @PostMapping
    public ResponseEntity<RoomResponse> createRoom(
            @ModelAttribute RoomRequest request,
            @RequestPart(value = "thumbnailImage") MultipartFile thumbnailImage,
            @RequestPart(value = "images", required = false) List<MultipartFile> additionalImages
    ) {
        request.setThumbnailImage(thumbnailImage);
        request.setImages(additionalImages);

        // This now works because IRoomService.createRoom returns RoomResponse
        return ResponseEntity.ok(roomService.createRoom(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<RoomResponse> updateRoom(@PathVariable String id,
                                                   @ModelAttribute RoomRequest request,
                                                   @RequestPart(value = "thumbnailImage", required = false) MultipartFile thumbnailImage,
                                                   @RequestPart(value = "images", required = false) List<MultipartFile> additionalImages) {

        request.setThumbnailImage(thumbnailImage);
        request.setImages(additionalImages);

        return ResponseEntity.ok(roomService.updateRoom(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteRoom(@PathVariable String id) {
        roomService.deleteRoom(id);
        return ResponseEntity.ok("Room deleted successfully"); // Returns plain text "Room deleted successfully"
    }
}