// ProxyRoomService - Implements Proxy Pattern
// Lazy-loads RealRoomService and caches lightweight room data

import { RealRoomService } from "./RealRoomService";

export class ProxyRoomService {
  constructor() {
    this.realService = null;
    this.cachedRooms = null;
    this.cacheTimestamp = null;
    this.CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
  }

  getRealService() {
    if (!this.realService) {
      console.log("[ProxyRoomService] Lazy-loading RealRoomService...");
      this.realService = new RealRoomService();
    }
    return this.realService;
  }

  isCacheValid() {
    if (!this.cachedRooms || !this.cacheTimestamp) {
      return false;
    }
    const now = Date.now();
    return now - this.cacheTimestamp < this.CACHE_DURATION;
  }

  async getAllRooms() {
    // Check cache first
    if (this.isCacheValid()) {
      console.log("[ProxyRoomService] Returning cached rooms");
      return this.cachedRooms;
    }

    console.log(
      "[ProxyRoomService] Cache miss or expired, fetching from RealRoomService"
    );
    const realService = this.getRealService();
    const rooms = await realService.getAllRooms();

    // Update cache
    this.cachedRooms = rooms;
    this.cacheTimestamp = Date.now();

    return rooms;
  }

  async getRoomDetails(id) {
    console.log(
      "[ProxyRoomService] Delegating getRoomDetails to RealRoomService"
    );
    const realService = this.getRealService();
    return realService.getRoomDetails(id);
  }
}
