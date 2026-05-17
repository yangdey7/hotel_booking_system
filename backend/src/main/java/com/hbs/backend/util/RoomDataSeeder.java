package com.hbs.backend.util;

import com.hbs.backend.model.Room;
import com.hbs.backend.model.RoomDetails;
import com.hbs.backend.repository.RoomDetailsRepository;
import com.hbs.backend.repository.RoomRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@ConditionalOnProperty(prefix = "app.seed.rooms", name = "enabled", havingValue = "true")
public class RoomDataSeeder implements CommandLineRunner {

    private final RoomRepository roomRepository;
    private final RoomDetailsRepository roomDetailsRepository;

    public RoomDataSeeder(RoomRepository roomRepository, RoomDetailsRepository roomDetailsRepository) {
        this.roomRepository = roomRepository;
        this.roomDetailsRepository = roomDetailsRepository;
    }

    @Override
    public void run(String... args) {
        try {
            seedRoom(
                    "101",
                    "Deluxe King Room",
                    120.0,
                    2,
                    "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80",
                    List.of(
                            "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80",
                            "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80"
                    ),
                    "A comfortable deluxe king room with warm interiors, a private bathroom, workspace, and city-facing windows."
            );

            seedRoom(
                    "102",
                    "Twin Standard Room",
                    85.0,
                    2,
                    "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80",
                    List.of(
                            "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80",
                            "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80"
                    ),
                    "A practical twin room for friends or colleagues, with two beds, storage space, and essential hotel amenities."
            );

            seedRoom(
                    "201",
                    "Family Suite",
                    180.0,
                    4,
                    "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80",
                    List.of(
                            "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80",
                            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80"
                    ),
                    "A spacious family suite with separate sleeping areas, a lounge corner, and enough capacity for a small family."
            );

            seedRoom(
                    "202",
                    "Executive Suite",
                    240.0,
                    3,
                    "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80",
                    List.of(
                            "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80",
                            "https://images.unsplash.com/photo-1590490359683-658d3d23f972?auto=format&fit=crop&w=1200&q=80"
                    ),
                    "A premium suite designed for business stays, with a larger seating area, refined finishes, and enhanced comfort."
            );

            seedRoom(
                    "301",
                    "Mountain View Room",
                    150.0,
                    2,
                    "https://images.unsplash.com/photo-1571508601891-ca5e7a713859?auto=format&fit=crop&w=1200&q=80",
                    List.of(
                            "https://images.unsplash.com/photo-1571508601891-ca5e7a713859?auto=format&fit=crop&w=1200&q=80",
                            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80"
                    ),
                    "A peaceful room with a scenic view, soft lighting, and a relaxed atmosphere for leisure travelers."
            );

            seedRoom(
                    "302",
                    "Presidential Suite",
                    350.0,
                    4,
                    "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80",
                    List.of(
                            "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80",
                            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
                    ),
                    "The highest-tier suite with generous space, premium furniture, a lounge area, and an upgraded guest experience."
            );

            System.out.println("[RoomDataSeeder] Room seed check completed.");
        } catch (Exception ex) {
            System.err.println("[RoomDataSeeder] Room seeding skipped: " + ex.getMessage());
        }
    }

    private void seedRoom(
            String roomNumber,
            String type,
            Double price,
            Integer capacity,
            String thumbnailImage,
            List<String> images,
            String detailedDescription
    ) {
        if (roomRepository.existsByRoomNumber(roomNumber)) {
            return;
        }

        Room room = new Room();
        room.setRoomNumber(roomNumber);
        room.setType(type);
        room.setPrice(price);
        room.setCapacity(capacity);
        room.setIsAvailable(true);
        room.setThumbnailImage(thumbnailImage);
        room.setImages(images);

        Room savedRoom = roomRepository.save(room);

        RoomDetails details = new RoomDetails();
        details.setRoomID(savedRoom.getRoomID());
        details.setImages(images);
        details.setDetailedDescription(detailedDescription);
        roomDetailsRepository.save(details);
    }
}
