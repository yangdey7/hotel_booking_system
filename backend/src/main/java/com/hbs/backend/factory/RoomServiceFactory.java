package com.hbs.backend.factory;

import com.hbs.backend.repository.RoomDetailsRepository;
import com.hbs.backend.repository.RoomRepository;
import com.hbs.backend.service.IRoomService;
import com.hbs.backend.service.ProxyRoomService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Component
public class RoomServiceFactory {

    @Autowired
    private RoomRepository roomRepository;

    @Autowired
    private RoomDetailsRepository roomDetailsRepository;

    public IRoomService createRoomService() {
        System.out.println("[RoomServiceFactory] Manually creating ProxyRoomService");
        return new ProxyRoomService(roomRepository, roomDetailsRepository);
    }
}
