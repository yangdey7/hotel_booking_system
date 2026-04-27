export class RealRoomService {
  constructor() {
    // Assuming the API base URL is handled here. Use the environment variable or default.
    this.baseURL = process.env.REACT_APP_API_URL || "http://localhost:8000/api";
    // NOTE: Based on typical Spring Boot setups, port 8080 is often used.
  }

  // --- PAGINATED FETCH ---
  async getAllRooms(page = 0, size = 10) {
    try {
      const response = await fetch(
        // Assuming your backend is configured for pagination via query parameters
        `${this.baseURL}/rooms?page=${page}&size=${size}`
      );

      if (!response.ok) {
        // Attempt to parse error body if available, otherwise use status text
        const errorText = await response.text();
        throw new Error(
          `HTTP error! Status: ${response.status}. Message: ${errorText}`
        );
      }

      const data = await response.json();
      return data; // Returns object { content: [], totalPages: N, etc. }
    } catch (error) {
      console.error("Error fetching paginated rooms:", error);
      throw error;
    }
  }

  // --- GET DETAILS ---
  async getRoomDetails(id) {
    try {
      const response = await fetch(`${this.baseURL}/rooms/${id}/details`);

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          `HTTP error! Status: ${response.status}. Message: ${errorText}`
        );
      }

      const data = await response.json();
      return data; // Returns RoomDetailsResponse JSON
    } catch (error) {
      console.error("Error fetching room details:", error);
      throw error;
    }
  }

  // --- CREATE ---
  async createRoom(formData) {
    try {
      // formData must be a native FormData object (for multipart/form-data)
      const response = await fetch(`${this.baseURL}/rooms`, {
        method: "POST",
        body: formData, // Spring will process this as @ModelAttribute + @RequestPart
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          `HTTP error! Status: ${response.status}. Message: ${errorText}`
        );
      }

      return await response.json(); // Expects RoomResponse JSON
    } catch (error) {
      console.error("Error creating room:", error);
      throw error;
    }
  }

  // --- UPDATE ---
  async updateRoom(roomId, formData) {
    try {
      const response = await fetch(`${this.baseURL}/rooms/${roomId}`, {
        method: "PUT",
        body: formData, // Spring will process this as @ModelAttribute + @RequestPart
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          `HTTP error! Status: ${response.status}. Message: ${errorText}`
        );
      }

      return await response.json(); // Expects RoomResponse JSON
    } catch (error) {
      console.error("Error updating room:", error);
      throw error;
    }
  }

  // --- DELETE (FIXED for Plain Text Response) ---
  async deleteRoom(roomId) {
    try {
      const response = await fetch(`${this.baseURL}/rooms/${roomId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          `HTTP error! Status: ${response.status}. Message: ${errorText}`
        );
      }

      // FIX: Use response.text() instead of response.json()
      // to handle the plain text success message ("Room deleted successfully").
      return await response.text();
    } catch (error) {
      console.error("Error deleting room:", error);
      throw error;
    }
  }
}
