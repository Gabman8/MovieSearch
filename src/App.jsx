import { useState, useEffect } from "react";
import SearchBar from "./components/searchbar";
import MovieDetail from "./components/movieDetail";
import { getPopularMovies, searchMovies } from "./services/api";
import "./App.css";

export function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadPopularmovies() {
    try {
      const popularMovies = await getPopularMovies();
      console.log(JSON.stringify(popularMovies));
      setData(popularMovies);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPopularmovies();
  }, []);

  async function Search() {
    try {
      if (searchQuery !== "") {
        const results = await searchMovies(searchQuery);
        setData(results);
      }
    } catch (err) {
      console.log("Error fetching search results:", err);
    }
  }

  function setSearchTerm(value) {
    setSearchQuery(value);
  }

  function addFavorite(movie) {
    var foundMovie = favorites.find((Oldmovie) => Oldmovie.id === movie.id);
    if (!foundMovie) {
      setFavorites([...favorites, movie]);
    } else {
      console.log("repetido");
    }
  }


  return (
    <>
      <div className="movieBody">
        <div className="searchContainer">
          <SearchBar onSetSearchTerm={setSearchTerm} />
          <button className="searchButton" onClick={Search}>
            Search
          </button>
        </div>
        <div className="movieList">
          {data.map((movie) => (
            <MovieDetail key={movie.id} movieInfo={movie} onAddFavorite={addFavorite} />
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
