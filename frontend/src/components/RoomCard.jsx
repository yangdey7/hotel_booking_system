// "use client";

// import { useNavigate } from "react-router-dom";
// import { BiCheckCircle } from "react-icons/bi";
// import { BsPeopleFill } from "react-icons/bs";

// // --- START: Image URL Helper Logic ---
// // 1. Determine the base API host. Assumes API URL is like http://localhost:8000/api
// const baseURL = process.env.REACT_APP_API_URL || "http://localhost:8000/api";
// const apiHost = baseURL.replace("/api", ""); // Extracts the host: e.g., http://localhost:8000

// // 2. Helper function to ensure images load from the backend host
// const getAbsoluteImageUrl = (path) => {
//   if (!path) return "/placeholder.svg"; // Fallback placeholder
//   if (path.startsWith("http")) return path; // Use absolute URL if it's already one
//   return `${apiHost}${path}`; // Prepend the backend host (e.g., http://localhost:8000/uploads/...)
// };
// // --- END: Image URL Helper Logic ---

// const RoomCard = ({ room, featured = false }) => {
//   const navigate = useNavigate();

//   const handleViewDetails = () => {
//     navigate(`/rooms/${room.roomID}`);
//   };

//   const imageUrl = room.thumbnailImage || "";

//   return (
//     <div
//       className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden position-relative m-7"
//       style={{ cursor: "pointer", maxWidth: "310px" }}
//       onClick={handleViewDetails}
//     >
//       <div
//         className="position-absolute top-0 end-0 px-3 py-2 m-3 rounded-pill fw-bold text-white"
//         style={{
//           backgroundColor: "#F4A261",
//           zIndex: 1,
//           fontSize: "0.9rem",
//         }}
//       >
//         ${room.price} per night
//       </div>

//       <img
//         src={getAbsoluteImageUrl(imageUrl)} // <-- UPDATED SRC
//         className="card-img-top"
//         alt={room.type}
//         style={{ height: "250px", objectFit: "cover" }}
//         crossOrigin="anonymous"
//       />

//       <div className="card-body p-3">
//         <h5 className="card-title fw-bold mb-2" style={{ color: "#1D3557" }}>
//           {room.type}
//         </h5>

//         <p className="card-text text-muted mb-2">Room #{room.roomNumber}</p>

//         <div className="d-flex align-items-center mb-3">
//           <span
//             className="badge me-2 px-3 py-2"
//             style={{ backgroundColor: "#F1FAEE", color: "#1D3557" }}
//           >
//             <BsPeopleFill className="me-1"></BsPeopleFill>
//             {room.capacity} Guests
//           </span>

//           <span
//             className={`badge px-3 py-2 ${
//               room.isAvailable ? "bg-success" : "bg-secondary"
//             }`}
//           >
//             {room.isAvailable ? (
//               <>
//                 <BiCheckCircle className="me-1"></BiCheckCircle>
//                 Available
//               </>
//             ) : (
//               "Booked"
//             )}
//           </span>
//         </div>

//         <button
//           className="btn w-100 fw-bold rounded-pill"
//           style={{
//             backgroundColor: "#1D3557",
//             borderColor: "#1D3557",
//             color: "#fff",
//           }}
//           onClick={(e) => {
//             e.stopPropagation();
//             handleViewDetails();
//           }}
//         >
//           View Details
//         </button>
//       </div>
//     </div>
//   );
// };

// export default RoomCard;
"use client";

import { useNavigate } from "react-router-dom";
import { BiCheckCircle } from "react-icons/bi";
import { BsPeopleFill } from "react-icons/bs";

// --- START: Image URL Helper Logic ---
// 1. Determine the base API host. Assumes API URL is like http://localhost:8000/api
const baseURL = process.env.REACT_APP_API_URL || "http://localhost:8000/api";
const apiHost = baseURL.replace("/api", ""); // Extracts the host: e.g., http://localhost:8000

// 2. Helper function to ensure images load from the backend host
const getAbsoluteImageUrl = (path) => {
  if (!path) return "/placeholder.svg"; // Fallback placeholder
  if (path.startsWith("http")) return path; // Use absolute URL if it's already one
  return `${apiHost}${path}`; // Prepend the backend host (e.g., http://localhost:8000/uploads/...)
};
// --- END: Image URL Helper Logic ---

const RoomCard = ({ room, featured = false }) => {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/rooms/${room.roomID}`);
  };

  const imageUrl = room.thumbnailImage || "";

  return (
    <div
      // Removed m-7 margin to allow parent grid (g-5) to manage spacing
      className="card h-100 border-0 rounded-0 overflow-hidden position-relative"
      style={{ cursor: "pointer" }}
      onClick={handleViewDetails}
    >
      <div
        className="position-absolute top-0 end-0 px-2 py-1 m-3 rounded-0 fw-bold text-white"
        style={{
          backgroundColor: "#F4A261",
          zIndex: 1,
          fontSize: "12px",
        }}
      >
        ${room.price} per night
      </div>

      <img
        src={getAbsoluteImageUrl(imageUrl)} // <-- UPDATED SRC
        className="card-img-top"
        alt={room.type}
        style={{ height: "250px", objectFit: "cover" }}
        crossOrigin="anonymous"
      />

      <div className="card-body p-3">
        <h5 className="card-title fw-bold mb-2" style={{ color: "#1D3557" }}>
          {room.type}
        </h5>

        <p className="card-text text-muted mb-2">Room #{room.roomNumber}</p>

        <div className="d-flex align-items-center mb-3 ">
          <span
            className="badge me-2 px-3 py-2 rounded-0"
            style={{ backgroundColor: "#F1FAEE", color: "#1D3557" }}
          >
            <BsPeopleFill className="me-1"></BsPeopleFill>
            {room.capacity} Guests
          </span>

          <span
            className={`badge px-3 py-2 rounded-0 ${
              room.isAvailable ? "bg-success" : "bg-secondary"
            }`}
          >
            {room.isAvailable ? (
              <>
                <BiCheckCircle className="me-1"></BiCheckCircle>
                Available
              </>
            ) : (
              "Booked"
            )}
          </span>
        </div>

        <button
          className="btn w-100 fw-bold rounded-0"
          style={{
            backgroundColor: "#1D3557",
            borderColor: "#1D3557",
            color: "#fff",
          }}
          onClick={(e) => {
            e.stopPropagation();
            handleViewDetails();
          }}
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default RoomCard;
