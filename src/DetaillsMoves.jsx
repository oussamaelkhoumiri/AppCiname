import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Details() {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = useSelector((state) =>
    state.admin.Moves.find((item) => String(item.id) === id)
  );

  if (!movie) return <p>Film introuvable.</p>;
  return (
    <div>
      <img src={movie.image || movie.img} alt={movie.name} />
      <h3>{movie.name}</h3>
      <p>{movie.desc}</p>
      <p>Prix: {movie.prix} DH</p>
      <p>Durée: {movie.dure}</p>
      <button onClick={() => navigate(-1)}>Return to the page</button>
    </div>
  );
}