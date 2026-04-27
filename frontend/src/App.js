import React from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";

import StaffLayout from "./components/StaffLayout";

// staff pages
import Service from "./pages/staff/Service";
import Booking from "./pages/staff/Booking";
import Room from "./pages/staff/Room";
import BookingDetail from "./pages/staff/BookingDetail";
import RoomForm from "./pages/staff/RoomForm";
import ServiceForm from "./pages/staff/ServiceForm";
import EditRoomWrapper from "./components/EditRoomWrapper";

import Home from "./pages/Home";
import AllRooms from "./pages/AllRooms";
import RoomDetails from "./pages/RoomDetails";
import StaffLogin from "./pages/StaffLogin";
import StaffSignup from "./pages/StaffSignup";

const PublicRoute = ({ children }) => {
  const staffToken = localStorage.getItem("staffToken");
  if (staffToken) {
    return <Navigate to="/staff/home" replace />;
  }
  return children;
};

const ProtectedRoute = ({ children }) => {
  const staffToken = localStorage.getItem("staffToken");

  if (!staffToken) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route
            path="/"
            element={
              <PublicRoute>
                <Home />
              </PublicRoute>
            }
          />
          <Route
            path="/rooms"
            element={
              <PublicRoute>
                <AllRooms />
              </PublicRoute>
            }
          />
          <Route
            path="/rooms/:id"
            element={
              <PublicRoute>
                <RoomDetails />
              </PublicRoute>
            }
          />
          <Route
            path="/login"
            element={
              <PublicRoute>
                <StaffLogin />
              </PublicRoute>
            }
          />
          <Route
            path="/signup"
            element={
              <PublicRoute>
                <StaffSignup />
              </PublicRoute>
            }
          />

          <Route
            path="/staff/*"
            element={
              <ProtectedRoute>
                <Routes>
                  <Route
                    path="home"
                    element={
                      <StaffLayout>
                        <Booking />
                      </StaffLayout>
                    }
                  />
                  <Route
                    path="room"
                    element={
                      <StaffLayout>
                        <Room />
                      </StaffLayout>
                    }
                  />
                  <Route
                    path="service"
                    element={
                      <StaffLayout>
                        <Service />
                      </StaffLayout>
                    }
                  />
                  <Route
                    path="booking-detail/:bookingId"
                    element={
                      <StaffLayout>
                        <BookingDetail />
                      </StaffLayout>
                    }
                  />
                  <Route
                    path="room/add"
                    element={
                      <StaffLayout>
                        <RoomForm />
                      </StaffLayout>
                    }
                  />
                  <Route
                    path="room/edit/:roomID"
                    element={
                      <StaffLayout>
                        <EditRoomWrapper />
                      </StaffLayout>
                    }
                  />
                  <Route
                    path="service/add"
                    element={
                      <StaffLayout>
                        <ServiceForm />
                      </StaffLayout>
                    }
                  />
                  <Route path="*" element={<h1>404 Staff Page Not Found</h1>} />
                </Routes>
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
