
import { useNavigate } from "react-router-dom";
import Navbar from "../components/NavBar";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import MostPicked from "../components/MostPicked";
import Footer from "../components/Footer";

const Home = () => {
  const navigate = useNavigate();

  const handleSearch = (searchParams) => {
    console.log("Home received search params:", searchParams);
    const params = new URLSearchParams({
      checkIn: searchParams.checkIn,
      guests: searchParams.guests.toString(),
      ...(searchParams.location && { location: searchParams.location }),
    });
    navigate(`/rooms?${params.toString()}`);
  };

  return (
    <div className="home-page">
      <Navbar />
      <Hero />
      <SearchBar onSearch={handleSearch} />
      <MostPicked />
      <Footer />
    </div>
  );
};

export default Home;
