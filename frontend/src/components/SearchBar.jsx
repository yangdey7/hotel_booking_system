"use client";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BiCalendarCheck } from "react-icons/bi";
import { BsPeople } from "react-icons/bs";

const SearchBar = ({ onSearch }) => {
  const navigate = useNavigate();
  const [checkIn, setCheckIn] = useState("");
  const [guests, setGuests] = useState(2);

  const handleSearch = () => {
    if (!checkIn) {
      alert("Please select a check-in date");
      return;
    }

    const searchParams = {
      checkIn,
      guests,
    };

    console.log("[v0] Searching with params:", searchParams);

    // Pass search params to parent or navigate to rooms page with filters
    if (onSearch) {
      onSearch(searchParams);
    } else {
      // Navigate to all rooms page with search params
      const params = new URLSearchParams({
        checkIn,
        guests: guests.toString(),
      });
      navigate(`/rooms?${params.toString()}`);
    }
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div
      className="search-bar-container py-4"
      style={{
        backgroundColor: "#fff",
        marginTop: "-50px",
        position: "relative",
        zIndex: 10,
      }}
    >
      <div className="container">
        <div className="border-0 rounded-4">
          <div className="card-body p-4">
            <div className="row g-3 align-items-end">
              <div className="col-md-5">
                <label
                  className="form-label fw-semibold"
                  style={{ color: "#1D3557" }}
                >
                  <BiCalendarCheck className="me-2" />
                  Check Available
                </label>
                <input
                  type="date"
                  className="form-control rounded-0"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  min={today}
                  style={{ borderColor: "#457B9D" }}
                />
              </div>
              <div className="col-md-4">
                <label
                  className="form-label fw-semibold"
                  style={{ color: "#1D3557" }}
                >
                  <BsPeople className="me-2" />
                  Person
                </label>
                <select
                  className="form-select rounded-0"
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  style={{ borderColor: "#457B9D" }}
                >
                  <option value={1}>1 Person</option>
                  <option value={2}>2 Persons</option>
                  <option value={3}>3 Persons</option>
                  <option value={4}>4 Persons</option>
                  <option value={5}>5+ Persons</option>
                </select>
              </div>
              <div className="col-md-3">
                <button
                  className="btn w-100 py-2 fw-bold rounded-0"
                  onClick={handleSearch}
                  style={{
                    backgroundColor: "#457B9D",
                    borderColor: "#457B9D",
                    color: "#fff",
                  }}
                >
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
