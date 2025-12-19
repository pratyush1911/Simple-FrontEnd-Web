import { createContext, useState, useContext, useEffect } from "react";
const MovieContext = createContext();
export const UseMovieContext = () => useContext(MovieContext);
export const MovieProvider = ({ children }) => {
  const [favorites, setfavorites] = useState([]);
  useEffect(() => {
    const storedfavs = localStorage.getItem("favorites");
    if (storedfavs) setfavorites(JSON.parse(storedfavs));
  }, []);
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);
  const addtofavorites = (movie) => {
    setfavorites((prev) => [...prev, movie]);
  };
  const removefavorites = (movieId) => {
    setfavorites((prev) => prev.filter((movie) => movie.id !== movieId));
  };
  const Isfavorite = (movieId) => {
    return favorites.some((movie) => movie.id === movieId);
  };
  const value = {
    favorites,
    addtofavorites,
    removefavorites,
    Isfavorite,
  };
  return (
    <MovieContext.Provider value={value}>{children}</MovieContext.Provider>
  );
};
