// Room Service Interface
// Defines the contract for room service implementations

export const RoomResponse = {
  roomID: "",
  roomNumber: "",
  type: "",
  price: 0,
  capacity: 0,
  isAvailable: false,
  thumbnailImage: "",
};

export const RoomDetailsResponse = {
  ...RoomResponse,
  images: [],
  detailedDescription: "",
};
