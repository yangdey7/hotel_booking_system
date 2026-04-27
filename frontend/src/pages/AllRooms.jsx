// "use client";

// import { useState, useEffect } from "react";
// import { useSearchParams } from "react-router-dom";
// import Navbar from "../components/NavBar";
// import Footer from "../components/Footer";
// import RoomCard from "../components/RoomCard";
// import { RoomServiceFactory } from "../services/RoomServiceFactory";

// const AllRooms = () => {
//   const [searchParams] = useSearchParams();
//   const [rooms, setRooms] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [filter, setFilter] = useState("all");

//   const checkInDate = searchParams.get("checkIn");
//   const guestsCount = Number.parseInt(searchParams.get("guests")) || 0;
//   const location = searchParams.get("location");

//   useEffect(() => {
//     const fetchRooms = async () => {
//       try {
//         setLoading(true);
//         const roomService = RoomServiceFactory.createRoomService();
//         const allRooms = await roomService.getAllRooms();

//         let filteredRooms = allRooms;

//         // Filter by capacity if guests count is provided
//         if (guestsCount > 0) {
//           filteredRooms = filteredRooms.filter(
//             (room) => room.capacity >= guestsCount
//           );
//           console.log(
//             "[v0] Filtered by capacity:",
//             guestsCount,
//             "Found:",
//             filteredRooms.length
//           );
//         }

//         // If checkIn date is provided, only show available rooms
//         if (checkInDate) {
//           filteredRooms = filteredRooms.filter((room) => room.isAvailable);
//           console.log(
//             "[v0] Filtered by availability for date:",
//             checkInDate,
//             "Found:",
//             filteredRooms.length
//           );
//         }

//         setRooms(filteredRooms);
//       } catch (err) {
//         console.error("[v0] Error fetching all rooms:", err);
//         setError("Failed to load rooms. Please try again later.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchRooms();
//   }, [checkInDate, guestsCount, location]);

//   const filteredRooms = rooms.filter((room) => {
//     if (filter === "all") return true;
//     if (filter === "available") return room.isAvailable;
//     if (filter === "booked") return !room.isAvailable;
//     return true;
//   });

//   return (
//     <div className="all-rooms-page">
//       <Navbar />

//       <section
//         className="py-5"
//         style={{ backgroundColor: "#F1FAEE", minHeight: "80vh" }}
//       >
//         <div className="container">
//           <div className="row mb-4 ">
//             <div className="col-12">
//               <h1 className="fw-bold mb-3" style={{ color: "#1D3557" }}>
//                 {checkInDate || guestsCount > 0
//                   ? "Search Results"
//                   : "All Available Rooms"}
//               </h1>
//               {(checkInDate || guestsCount > 0) && (
//                 <div className="mb-3">
//                   <span
//                     className="badge me-2 px-3 py-2"
//                     style={{ backgroundColor: "#457B9D", color: "#fff" }}
//                   >
//                     {checkInDate && `Check-in: ${checkInDate}`}
//                   </span>
//                   {guestsCount > 0 && (
//                     <span
//                       className="badge me-2 px-3 py-2"
//                       style={{ backgroundColor: "#457B9D", color: "#fff" }}
//                     >
//                       {guestsCount} Guest{guestsCount > 1 ? "s" : ""}
//                     </span>
//                   )}
//                 </div>
//               )}
//               <p className="text-muted mb-4">
//                 {checkInDate || guestsCount > 0
//                   ? `Found ${filteredRooms.length} room${
//                       filteredRooms.length !== 1 ? "s" : ""
//                     } matching your search`
//                   : "Browse through all our luxurious rooms and find your perfect stay"}
//               </p>

//               {/* Filter buttons */}
//               <div className="btn-group mb-4" role="group">
//                 <button
//                   className={`btn ${
//                     filter === "all" ? "btn-primary" : "btn-outline-primary"
//                   }`}
//                   style={
//                     filter === "all"
//                       ? { backgroundColor: "#457B9D", borderColor: "#457B9D" }
//                       : { color: "#457B9D", borderColor: "#457B9D" }
//                   }
//                   onClick={() => setFilter("all")}
//                 >
//                   All Rooms
//                 </button>
//                 <button
//                   className={`btn ${
//                     filter === "available"
//                       ? "btn-primary"
//                       : "btn-outline-primary"
//                   }`}
//                   style={
//                     filter === "available"
//                       ? { backgroundColor: "#457B9D", borderColor: "#457B9D" }
//                       : { color: "#457B9D", borderColor: "#457B9D" }
//                   }
//                   onClick={() => setFilter("available")}
//                 >
//                   Available Only
//                 </button>
//                 <button
//                   className={`btn ${
//                     filter === "booked" ? "btn-primary" : "btn-outline-primary"
//                   }`}
//                   style={
//                     filter === "booked"
//                       ? { backgroundColor: "#457B9D", borderColor: "#457B9D" }
//                       : { color: "#457B9D", borderColor: "#457B9D" }
//                   }
//                   onClick={() => setFilter("booked")}
//                 >
//                   Booked
//                 </button>
//               </div>
//             </div>
//           </div>

//           {loading ? (
//             <div className="text-center py-5">
//               <div
//                 className="spinner-border"
//                 role="status"
//                 style={{ color: "#457B9D" }}
//               >
//                 <span className="visually-hidden">Loading...</span>
//               </div>
//               <p className="mt-3" style={{ color: "#1D3557" }}>
//                 Loading rooms...
//               </p>
//             </div>
//           ) : error ? (
//             <div className="alert alert-warning text-center" role="alert">
//               {error}
//             </div>
//           ) : filteredRooms.length === 0 ? (
//             <div className="text-center py-5">
//               <p className="text-muted">No rooms found matching your filter.</p>
//             </div>
//           ) : (
//             <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-7">
//               {filteredRooms.map((room) => (
//                 <RoomCard key={room.roomID} room={room} featured={false} />
//               ))}
//             </div>
//           )}
//         </div>
//       </section>

//       <Footer />
//     </div>
//   );
// };

// export default AllRooms;
"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";
import RoomCard from "../components/RoomCard";
import { RoomServiceFactory } from "../services/RoomServiceFactory";

const AllRooms = () => {
  const [searchParams] = useSearchParams();
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all");

  const checkInDate = searchParams.get("checkIn");
  const guestsCount = Number.parseInt(searchParams.get("guests")) || 0;
  const location = searchParams.get("location");

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        setLoading(true);
        const roomService = RoomServiceFactory.createRoomService();
        const allRooms = await roomService.getAllRooms();

        let filteredRooms = allRooms;

        // Filter by capacity if guests count is provided
        if (guestsCount > 0) {
          filteredRooms = filteredRooms.filter(
            (room) => room.capacity >= guestsCount
          );
          console.log(
            "[v0] Filtered by capacity:",
            guestsCount,
            "Found:",
            filteredRooms.length
          );
        }

        // If checkIn date is provided, only show available rooms
        if (checkInDate) {
          filteredRooms = filteredRooms.filter((room) => room.isAvailable);
          console.log(
            "[v0] Filtered by availability for date:",
            checkInDate,
            "Found:",
            filteredRooms.length
          );
        }

        setRooms(filteredRooms);
      } catch (err) {
        console.error("[v0] Error fetching all rooms:", err);
        setError("Failed to load rooms. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchRooms();
  }, [checkInDate, guestsCount, location]);

  const filteredRooms = rooms.filter((room) => {
    if (filter === "all") return true;
    if (filter === "available") return room.isAvailable;
    if (filter === "booked") return !room.isAvailable;
    return true;
  });

  return (
    <div className="all-rooms-page">
      <Navbar />

      <section
        className="py-5"
        style={{ backgroundColor: "#F1FAEE", minHeight: "80vh" }}
      >
        <div className="container">
          <div className="row mb-4">
            <div className="col-12">
              <h1 className="fw-bold mb-3" style={{ color: "#1D3557" }}>
                {checkInDate || guestsCount > 0
                  ? "Search Results"
                  : "All Available Rooms"}
              </h1>
              {(checkInDate || guestsCount > 0) && (
                <div className="mb-3">
                  <span
                    className="badge me-2 px-3 py-2"
                    style={{ backgroundColor: "#457B9D", color: "#fff" }}
                  >
                    {checkInDate && `Check-in: ${checkInDate}`}
                  </span>
                  {guestsCount > 0 && (
                    <span
                      className="badge me-2 px-3 py-2"
                      style={{ backgroundColor: "#457B9D", color: "#fff" }}
                    >
                      {guestsCount} Guest{guestsCount > 1 ? "s" : ""}
                    </span>
                  )}
                </div>
              )}
              <p className="text-muted mb-4">
                {checkInDate || guestsCount > 0
                  ? `Found ${filteredRooms.length} room${
                      filteredRooms.length !== 1 ? "s" : ""
                    } matching your search`
                  : "Browse through all our luxurious rooms and find your perfect stay"}
              </p>

              {/* Filter buttons */}
              <div className="btn-group mb-4" role="group">
                <button
                  className={`btn ${
                    filter === "all" ? "btn-primary" : "btn-outline-primary"
                  }`}
                  style={
                    filter === "all"
                      ? { backgroundColor: "#457B9D", borderColor: "#457B9D" }
                      : { color: "#457B9D", borderColor: "#457B9D" }
                  }
                  onClick={() => setFilter("all")}
                >
                  All Rooms
                </button>
                <button
                  className={`btn ${
                    filter === "available"
                      ? "btn-primary"
                      : "btn-outline-primary"
                  }`}
                  style={
                    filter === "available"
                      ? { backgroundColor: "#457B9D", borderColor: "#457B9D" }
                      : { color: "#457B9D", borderColor: "#457B9D" }
                  }
                  onClick={() => setFilter("available")}
                >
                  Available Only
                </button>
                <button
                  className={`btn ${
                    filter === "booked" ? "btn-primary" : "btn-outline-primary"
                  }`}
                  style={
                    filter === "booked"
                      ? { backgroundColor: "#457B9D", borderColor: "#457B9D" }
                      : { color: "#457B9D", borderColor: "#457B9D" }
                  }
                  onClick={() => setFilter("booked")}
                >
                  Booked
                </button>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div
                className="spinner-border"
                role="status"
                style={{ color: "#457B9D" }}
              >
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-3" style={{ color: "#1D3557" }}>
                Loading rooms...
              </p>
            </div>
          ) : error ? (
            <div className="alert alert-warning text-center" role="alert">
              {error}
            </div>
          ) : filteredRooms.length === 0 ? (
            <div className="text-center py-5">
              <p className="text-muted">No rooms found matching your filter.</p>
            </div>
          ) : (
            // The g-5 class is used here for increased spacing (gutters)
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-5">
              {filteredRooms.map((room) => (
                // Wrap the RoomCard in a column div so the g-5 class works correctly
                <div key={room.roomID} className="col">
                  <RoomCard room={room} featured={false} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AllRooms;
