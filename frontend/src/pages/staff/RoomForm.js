// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { RoomServiceFactory } from "../../services/RoomServiceFactory";

// const RoomForm = ({ initialData = {}, isEdit = false }) => {
//   const navigate = useNavigate();
//   // Assuming RoomServiceFactory returns a wrapper, and we get the RealService for direct calls
//   const roomService = RoomServiceFactory.createRoomService();

//   // 1. Initialize form state from initialData (fetched in wrapper)
//   const [formData, setFormData] = useState({
//     roomNumber: initialData.roomNumber || "",
//     type: initialData.type || "",
//     price: initialData.price || "",
//     capacity: initialData.capacity || "",
//     detailedDescription: initialData.detailedDescription || "",
//     thumbnailImage: null, // Always starts as null for file inputs (cannot be pre-filled)
//     images: null, // Always starts as null for file inputs
//   });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   // Status variables for display hints
//   const existingImagesCount = initialData.images
//     ? initialData.images.length
//     : 0;
//   // Check if initialData has a value for the thumbnail (like a URL/path)
//   const hasExistingThumbnail = !!initialData.thumbnailImage;

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prevData) => ({
//       ...prevData,
//       [name]: value,
//     }));
//   };

//   const handleFileChange = (e) => {
//     const { name, files } = e.target;
//     setFormData((prevData) => ({
//       ...prevData,
//       [name]: files, // Set the FileList object
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError(null);

//     const nativeFormData = new FormData();

//     // Append text fields (ensure keys match backend DTO)
//     nativeFormData.append("roomNumber", formData.roomNumber);
//     nativeFormData.append("type", formData.type);
//     nativeFormData.append("price", formData.price);
//     nativeFormData.append("capacity", formData.capacity);
//     nativeFormData.append("detailedDescription", formData.detailedDescription);

//     // Append files ONLY if a new file was selected (since it cannot be pre-filled)
//     if (formData.thumbnailImage && formData.thumbnailImage.length > 0) {
//       nativeFormData.append("thumbnailImage", formData.thumbnailImage[0]);
//     }

//     if (formData.images) {
//       for (let i = 0; i < formData.images.length; i++) {
//         // Use 'images' key for multiple files
//         nativeFormData.append("images", formData.images[i]);
//       }
//     }

//     try {
//       const roomServiceInstance = roomService.getRealService();
//       let response;
//       if (isEdit) {
//         response = await roomServiceInstance.updateRoom(
//           initialData.roomID,
//           nativeFormData
//         );
//         alert("Room updated successfully!");
//       } else {
//         response = await roomServiceInstance.createRoom(nativeFormData);
//         alert("Room created successfully!");
//       }

//       navigate("/staff/room");
//     } catch (err) {
//       console.error("API Error:", err);
//       // Attempt to extract error message
//       const errorMessage =
//         err.message ||
//         `Submission failed (HTTP 400): Check required fields and data types.`;
//       setError(errorMessage);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="container-fluid pt-4">
//       <h4 className="mb-2">{isEdit ? "Edit Room" : "List a new room"}</h4>
//       {error && <div className="alert alert-danger">{error}</div>}
//       <div className="mb-4">
//         <div className="card-body">
//           <form onSubmit={handleSubmit}>
//             <div className="row g-4">
//               {/* Room Number */}
//               <div className="col-md-6">
//                 <label htmlFor="roomNumber" className="form-label">
//                   Room Number
//                 </label>
//                 <input
//                   type="text"
//                   className="form-control rounded-0"
//                   id="roomNumber"
//                   name="roomNumber"
//                   value={formData.roomNumber}
//                   onChange={handleInputChange}
//                   required
//                 />
//               </div>

//               {/* Room Type (Dropdown/Select) */}
//               <div className="col-md-6">
//                 <label htmlFor="type" className="form-label">
//                   Room Type
//                 </label>
//                 <select
//                   className="form-select rounded-0"
//                   id="type"
//                   name="type"
//                   // Must be bound to state which holds the initialData value
//                   value={formData.type}
//                   onChange={handleInputChange}
//                   required
//                 >
//                   <option value="">Select room type</option>
//                   <option value="Single">Single</option>
//                   <option value="Double">Double</option>
//                   <option value="Suite">Suite</option>
//                   <option value="Deluxe">Deluxe</option>
//                 </select>
//               </div>

//               {/* Room Price (name='price') */}
//               <div className="col-md-6">
//                 <label htmlFor="price" className="form-label">
//                   Room Price
//                 </label>
//                 <input
//                   type="number"
//                   className="form-control rounded-0"
//                   id="price"
//                   name="price"
//                   value={formData.price}
//                   onChange={handleInputChange}
//                   required
//                 />
//               </div>

//               {/* Room Capacity (name='capacity') */}
//               <div className="col-md-6">
//                 <label htmlFor="capacity" className="form-label">
//                   Room Capacity
//                 </label>
//                 <input
//                   type="number"
//                   className="form-control rounded-0"
//                   id="capacity"
//                   name="capacity"
//                   value={formData.capacity}
//                   onChange={handleInputChange}
//                   required
//                 />
//               </div>

//               {/* Detailed Description */}
//               <div className="col-12">
//                 <label htmlFor="detailedDescription" className="form-label">
//                   Detailed Description
//                 </label>
//                 <textarea
//                   className="form-control rounded-0"
//                   id="detailedDescription"
//                   name="detailedDescription"
//                   value={formData.detailedDescription}
//                   onChange={handleInputChange}
//                   rows="3"
//                 ></textarea>
//               </div>

//               {/* Cover Image (File Input) */}
//               <div className="col-md-6">
//                 <label htmlFor="thumbnailImage" className="form-label">
//                   Cover image
//                 </label>
//                 <input
//                   type="file"
//                   className="form-control rounded-0"
//                   id="thumbnailImage"
//                   name="thumbnailImage"
//                   onChange={handleFileChange}
//                   // Not required if editing and an image already exists
//                   required={!isEdit || !hasExistingThumbnail}
//                 />
//                 {/* Displaying existing image status */}
//                 {isEdit && hasExistingThumbnail && (
//                   <small className="text-muted">
//                     An existing image is set. Select a new file to replace it.
//                   </small>
//                 )}
//               </div>

//               {/* Additional Images (File Input) */}
//               <div className="col-md-6">
//                 <label htmlFor="images" className="form-label">
//                   Additional Images
//                 </label>
//                 <input
//                   type="file"
//                   className="form-control rounded-0"
//                   id="images"
//                   name="images"
//                   multiple // This allows selecting multiple images
//                   onChange={handleFileChange}
//                 />
//                 {/* Displaying existing image status */}
//                 {isEdit && existingImagesCount > 0 && (
//                   <small className="text-muted">
//                     {existingImagesCount} existing image(s) attached. Selecting
//                     new files will replace them.
//                   </small>
//                 )}
//                 {isEdit && existingImagesCount === 0 && (
//                   <small className="text-muted">
//                     No additional images currently set.
//                   </small>
//                 )}
//               </div>
//             </div>

//             {/* Submit button */}
//             <div className="mt-4">
//               <button
//                 type="submit"
//                 className="btn btn-primary rounded-0 px-4 py-2"
//                 disabled={loading}
//               >
//                 {loading
//                   ? "Processing..."
//                   : isEdit
//                   ? "Update Room"
//                   : "List room"}
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default RoomForm;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { RoomServiceFactory } from "../../services/RoomServiceFactory";

const RoomForm = ({ initialData = {}, isEdit = false }) => {
  const navigate = useNavigate();
  const roomService = RoomServiceFactory.createRoomService();

  const [formData, setFormData] = useState({
    roomNumber: initialData.roomNumber || "",
    type: initialData.type || "",
    price: initialData.price || "",
    capacity: initialData.capacity || "",
    detailedDescription: initialData.detailedDescription || "",
    thumbnailImage: null,
    images: null,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Status variables for display hints
  const existingImagesCount = initialData.images
    ? initialData.images.length
    : 0;
  const hasExistingThumbnail = !!initialData.thumbnailImage;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: files,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const nativeFormData = new FormData();

    // Append text fields
    nativeFormData.append("roomNumber", formData.roomNumber);
    nativeFormData.append("type", formData.type);
    nativeFormData.append("price", formData.price);
    nativeFormData.append("capacity", formData.capacity);
    nativeFormData.append("detailedDescription", formData.detailedDescription);

    // Append thumbnail ONLY if a new file was selected (if formData.thumbnailImage is not null/empty)
    if (formData.thumbnailImage && formData.thumbnailImage.length > 0) {
      nativeFormData.append("thumbnailImage", formData.thumbnailImage[0]);
    }

    // Append additional images ONLY if new files were selected
    if (formData.images) {
      for (let i = 0; i < formData.images.length; i++) {
        nativeFormData.append("images", formData.images[i]);
      }
    }

    try {
      const roomServiceInstance = roomService.getRealService();
      if (isEdit) {
        // If editing, send the update request with the room ID
        await roomServiceInstance.updateRoom(
          initialData.roomID,
          nativeFormData
        );
        alert("Room updated successfully!");
      } else {
        // If creating, the thumbnail must be included (hence the 'required' on the input for non-edit mode)
        await roomServiceInstance.createRoom(nativeFormData);
        alert("Room created successfully!");
      }

      navigate("/staff/room");
    } catch (err) {
      console.error("API Error:", err);
      const errorMessage =
        err.message ||
        `Submission failed. Check required fields and network connection.`;
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid py-4">
      <div className="staff-page-header mb-4">
        <h4 className="staff-page-title mb-2">{isEdit ? "Edit Room" : "List a new room"}</h4>
        <p className="staff-page-subtitle mb-0">Manage room details using the same hotel booking workspace.</p>
      </div>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="staff-surface mb-4">
        <div className="p-4">
          <form onSubmit={handleSubmit}>
            <div className="row g-4">
              {/* Text/Select Fields (already working) */}
              <div className="col-md-6">
                <label htmlFor="roomNumber" className="form-label">
                  Room Number
                </label>
                <input
                  type="text"
                  className="form-control rounded-3"
                  id="roomNumber"
                  name="roomNumber"
                  value={formData.roomNumber}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="col-md-6">
                <label htmlFor="type" className="form-label">
                  Room Type
                </label>
                <select
                  className="form-select rounded-3"
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select room type</option>
                  <option value="Single">Single</option>
                  <option value="Double">Double</option>
                  <option value="Suite">Suite</option>
                  <option value="Deluxe">Deluxe</option>
                </select>
              </div>
              <div className="col-md-6">
                <label htmlFor="price" className="form-label">
                  Room Price
                </label>
                <input
                  type="number"
                  className="form-control rounded-3"
                  id="price"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="col-md-6">
                <label htmlFor="capacity" className="form-label">
                  Room Capacity
                </label>
                <input
                  type="number"
                  className="form-control rounded-3"
                  id="capacity"
                  name="capacity"
                  value={formData.capacity}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="col-12">
                <label htmlFor="detailedDescription" className="form-label">
                  Detailed Description
                </label>
                <textarea
                  className="form-control rounded-3"
                  id="detailedDescription"
                  name="detailedDescription"
                  value={formData.detailedDescription}
                  onChange={handleInputChange}
                  rows="3"
                ></textarea>
              </div>

              {/* Cover Image (File Input) - FIX APPLIED HERE */}
              <div className="col-md-6">
                <label htmlFor="thumbnailImage" className="form-label">
                  Cover image
                </label>
                <input
                  type="file"
                  className="form-control rounded-3"
                  id="thumbnailImage"
                  name="thumbnailImage"
                  onChange={handleFileChange}
                  // FIX: Set required ONLY if it's a new room OR if it's an edit and no image exists
                  required={!isEdit && !hasExistingThumbnail}
                />
                {isEdit && hasExistingThumbnail && (
                  <small className="text-muted">
                    An existing image is set. Leave blank to keep existing.
                  </small>
                )}
                {isEdit && !hasExistingThumbnail && (
                  <small className="text-danger">
                    Room has no thumbnail. Please upload one.
                  </small>
                )}
              </div>

              {/* Additional Images (File Input) - FIX: Set required to false for edit */}
              <div className="col-md-6">
                <label htmlFor="images" className="form-label">
                  Additional Images
                </label>
                <input
                  type="file"
                  className="form-control rounded-3"
                  id="images"
                  name="images"
                  multiple
                  onChange={handleFileChange}
                  // FIX: Never required during update, as it replaces existing ones
                  required={!isEdit && existingImagesCount === 0}
                />
                {isEdit && existingImagesCount > 0 && (
                  <small className="text-muted">
                    {existingImagesCount} existing image(s) attached. Selecting
                    new files will replace them.
                  </small>
                )}
                {isEdit && existingImagesCount === 0 && (
                  <small className="text-muted">
                    No additional images currently set.
                  </small>
                )}
              </div>
            </div>

            {/* Submit button */}
            <div className="mt-4">
              <button
                type="submit"
                className="staff-primary-btn btn px-4 py-2"
                disabled={loading}
              >
                {loading
                  ? "Processing..."
                  : isEdit
                  ? "Update Room"
                  : "List room"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RoomForm;
