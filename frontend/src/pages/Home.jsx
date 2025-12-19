import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import { getPopularMovies, searchMovies } from "../services/api";
import "../css/Home.css";
import Footer from "../components/footer";

function Home() {
  const [searchquery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadPopular() {
      try {
        setLoading(true);
        const data = await getPopularMovies();
        setMovies(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        setError("Failed to load movies");
      } finally {
        setLoading(false);
      }
    }
    loadPopular();
  }, []);

  async function HandleSearch(e) {
    e.preventDefault();

    if (!searchquery.trim()) return;
    if (loading) return;
    setLoading(true);
    try {
      const searchResults = await searchMovies(searchquery);
      setMovies(searchResults);
      setError(null);
    } catch (error) {
      setError("Failed to search movies...");
    } finally {
      setLoading(false);
    }
    setSearchQuery("");
  }

  return (
    <div className="home">
      <form onSubmit={HandleSearch} className="search-form">
        <div className="search-area">
          <input
            type="text"
            placeholder="Search for movies..."
            className="search-input"
            value={searchquery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="search-button">
            Search
          </button>
        </div>
      </form>

      {loading && <p style={{ color: "white" }}>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
      <Footer></Footer>
    </div>
  );
}

export default Home;
