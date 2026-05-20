package com.hbs.backend.repository;

import com.hbs.backend.model.RoomDetails;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface RoomDetailsRepository extends MongoRepository<RoomDetails, String> {
    Optional<RoomDetails> findByRoomID(String roomID);
}
