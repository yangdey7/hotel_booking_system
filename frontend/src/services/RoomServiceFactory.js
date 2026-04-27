// RoomServiceFactory - Creates room service instances

import { ProxyRoomService } from "./ProxyRoomService";

export class RoomServiceFactory {
  static createRoomService() {
    console.log("[RoomServiceFactory] Creating ProxyRoomService instance");
    return new ProxyRoomService();
  }
}
