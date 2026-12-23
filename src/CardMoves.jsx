import axios from "axios";
import { useEffect, useState } from "react";
import { Confirmation } from "./Confirmation";
import { useDispatch, useSelector } from "react-redux";
import { AddFavoris } from "./UserActions";
import { Link, useNavigate } from "react-router-dom";
import { fallbackMovies } from "./movies";
import { SetMoves } from "./AdminAction";

export default function Moves(){
  const [search, setSearch] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { connexion } = useSelector((state) => state.AuthAcconte);
  const { Moves: moves, loaded } = useSelector((state) => state.admin);
  const [loading, setLoading] = useState(!loaded);
  const isAdmin = connexion?.role === "admin";

  useEffect(() => {
    if (loaded) return;
    axios
      .get("http://localhost:5000")
      .then((res) => {
        if (!Array.isArray(res.data)) {
          throw new Error("La liste des films reçue est invalide.");
        }
        dispatch(SetMoves(res.data));
      })
      .catch(() => {
        dispatch(SetMoves(fallbackMovies));
      })
      .finally(() => setLoading(false));
  }, [dispatch, loaded]);

  const results = moves.filter((movie) =>
    movie.name?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <input
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Rechercher un film"
      />
      {results.map((movie) => (
        <div key={movie.id}>
          <img src={movie.image || movie.img} alt={movie.name} />
          <h2>{movie.name}</h2>
          <p>Prix: {movie.prix} DH</p>
          <Link to={`/details/${movie.id}`}>Details</Link>
          {isAdmin ? (
            <button
              onClick={() => navigate("/admin", { state: { movie } })}
            >
              Modifier
            </button>
          ) : (
            <div>
              <button onClick={() => setSelectedMovie(movie)}>Reservation now !</button>
              <button onClick={() => dispatch(AddFavoris(movie))}>Save favoret</button>
            </div>
          )}
        </div>
      ))}
      {selectedMovie && (
        <Confirmation movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}
    </div>
  );
}