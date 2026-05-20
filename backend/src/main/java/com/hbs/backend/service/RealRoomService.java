package com.hbs.backend.service;

import com.hbs.backend.dto.RoomDetailsResponse;
import com.hbs.backend.dto.RoomRequest;
import com.hbs.backend.dto.RoomResponse;
import com.hbs.backend.model.Room;
import com.hbs.backend.model.RoomDetails;
import com.hbs.backend.repository.RoomDetailsRepository;
import com.hbs.backend.repository.RoomRepository;

import org.springframework.web.multipart.MultipartFile;
import org.springframework.util.StringUtils;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

public class RealRoomService implements IRoomService {

    private final RoomRepository roomRepository;
    private final RoomDetailsRepository roomDetailsRepository;
    private static final Path FILE_STORAGE_LOCATION = Paths.get("./uploads").toAbsolutePath().normalize();

    public RealRoomService(RoomRepository roomRepository, RoomDetailsRepository roomDetailsRepository) {
        this.roomRepository = roomRepository;
        this.roomDetailsRepository = roomDetailsRepository;
        System.out.println("[RealRoomService] Manually instantiated with repositories");

        try {
            Files.createDirectories(FILE_STORAGE_LOCATION);
            System.out.println("[RealRoomService] File upload directory created at: " + FILE_STORAGE_LOCATION);
        } catch (Exception ex) {
            throw new RuntimeException("Could not create the directory where the uploaded files will be stored.", ex);
        }
    }

    private String saveFileAndGetUrl(MultipartFile file) {
        // ... (File saving logic is correct)
        if (file == null || file.isEmpty()) {
            return null;
        }

        String originalFileName = StringUtils.cleanPath(file.getOriginalFilename());
        String extension = "";
        int i = originalFileName.lastIndexOf('.');
        if (i > 0) {
            extension = originalFileName.substring(i);
        }
        String uniqueFileName = UUID.randomUUID().toString() + extension;

        try {
            if (uniqueFileName.contains("..")) {
                throw new IOException("Filename contains invalid path sequence " + uniqueFileName);
            }

            Path targetLocation = FILE_STORAGE_LOCATION.resolve(uniqueFileName);
            Files.copy(file.getInputStream(), targetLocation, StandardCopyOption.REPLACE_EXISTING);

            return "/uploads/" + uniqueFileName;

        } catch (IOException ex) {
            throw new RuntimeException("Could not store file " + originalFileName + ". Please try again!", ex);
        }
    }

    @Override
    public List<RoomResponse> getAllRooms() {
        // ... (Logic is correct)
        return roomRepository.findAll().stream()
                .map(room -> new RoomResponse(
                        room.getRoomID(),
                        room.getRoomNumber(),
                        room.getType(),
                        room.getPrice(),
                        room.getCapacity(),
                        room.getIsAvailable(),
                        room.getThumbnailImage()
                ))
                .collect(Collectors.toList());
    }

    @Override
    public RoomDetailsResponse getRoomDetails(String id) {
        // ... (Logic is correct)
        Room room = roomRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Room not found with ID: " + id));

        RoomDetails details = roomDetailsRepository.findByRoomID(id)
                .orElse(new RoomDetails(null, id, List.of(), "No description available"));

        return new RoomDetailsResponse(
                room.getRoomID(),
                room.getRoomNumber(),
                room.getType(),
                room.getPrice(),
                room.getCapacity(),
                room.getIsAvailable(),
                room.getThumbnailImage(),
                details.getImages(),
                details.getDetailedDescription()
        );
    }

    @Override
    public RoomResponse createRoom(RoomRequest request) { // FIX: Changed return type to RoomResponse
        if (roomRepository.existsByRoomNumber(request.getRoomNumber())) {
            throw new IllegalArgumentException("Room number already exists: " + request.getRoomNumber());
        }

        String thumbnailUrl = saveFileAndGetUrl(request.getThumbnailImage());

        List<String> imageUrls = null;
        if (request.getImages() != null) {
            imageUrls = request.getImages().stream()
                    .map(this::saveFileAndGetUrl)
                    .filter(url -> url != null)
                    .collect(Collectors.toList());
        }

        Room room = new Room();
        room.setRoomNumber(request.getRoomNumber());
        room.setType(request.getType());
        room.setPrice(request.getPrice());
        room.setCapacity(request.getCapacity());
        room.setIsAvailable(true);
        room.setThumbnailImage(thumbnailUrl);
        room.setImages(imageUrls);

        Room savedRoom = roomRepository.save(room);

        if (request.getDetailedDescription() != null || (imageUrls != null && !imageUrls.isEmpty())) {
            RoomDetails details = new RoomDetails();
            details.setRoomID(savedRoom.getRoomID());
            details.setImages(imageUrls);
            details.setDetailedDescription(request.getDetailedDescription());

            roomDetailsRepository.save(details);
        }

        // FIX: Return a RoomResponse instead of the saved Room model
        return new RoomResponse(
                savedRoom.getRoomID(),
                savedRoom.getRoomNumber(),
                savedRoom.getType(),
                savedRoom.getPrice(),
                savedRoom.getCapacity(),
                savedRoom.getIsAvailable(),
                savedRoom.getThumbnailImage()
        );
    }

    @Override
    public RoomResponse updateRoom(String roomId, RoomRequest request) {
        // ... (Logic is correct)
        Room room = roomRepository.findById(roomId)
                .orElseThrow(() -> new IllegalArgumentException("Room not found."));

        if (request.getRoomNumber() != null && !request.getRoomNumber().equals(room.getRoomNumber())) {
            if (roomRepository.existsByRoomNumber(request.getRoomNumber())) {
                throw new IllegalArgumentException("This room number already exists.");
            }
            room.setRoomNumber(request.getRoomNumber());
        }

        String newThumbnailUrl = saveFileAndGetUrl(request.getThumbnailImage());
        List<String> newImageUrls = null;

        if (request.getImages() != null) {
            newImageUrls = request.getImages().stream()
                    .map(this::saveFileAndGetUrl)
                    .filter(url -> url != null)
                    .collect(Collectors.toList());
        }

        if (request.getType() != null) room.setType(request.getType());
        if (request.getPrice() != null) room.setPrice(request.getPrice());
        if (request.getCapacity() != null) room.setCapacity(request.getCapacity());

        if (newThumbnailUrl != null) {
            room.setThumbnailImage(newThumbnailUrl);
        }

        roomRepository.save(room);

        RoomDetails details = roomDetailsRepository.findByRoomID(roomId)
                .orElse(new RoomDetails(null, roomId, List.of(), null));

        if (newImageUrls != null) {
            details.setImages(newImageUrls);
        }

        if (request.getDetailedDescription() != null) details.setDetailedDescription(request.getDetailedDescription());
        roomDetailsRepository.save(details);

        return new RoomResponse(
                room.getRoomID(),
                room.getRoomNumber(),
                room.getType(),
                room.getPrice(),
                room.getCapacity(),
                room.getIsAvailable(),
                room.getThumbnailImage()
        );
    }

    @Override
    public void deleteRoom(String roomId) {
        // ... (Logic is correct)
        if (!roomRepository.existsById(roomId)) {
            throw new IllegalArgumentException("Room not found.");
        }

        roomRepository.deleteById(roomId);
        roomDetailsRepository.findByRoomID(roomId)
                .ifPresent(details -> roomDetailsRepository.deleteById(details.getDetailsID()));
    }
}