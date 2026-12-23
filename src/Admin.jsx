import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { AddMoves, DeleteMoves, ModifierMoves } from "./AdminAction";

const emptyMovie = { name: "", desc: "", prix: "", dure: "", image: "" };

function movieToForm(movie) {
  if (!movie) return emptyMovie;
  return {
    name: movie.name || "",
    desc: movie.desc || "",
    prix: movie.prix ?? "",
    dure: movie.dure || "",
    image: movie.image || movie.img || "",
  };
}

export default function Admin() {
  const movies = useSelector((state) => state.admin.Moves);
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const [editingId, setEditingId] = useState(() => location.state?.movie?.id || null);
  const [form, setForm] = useState(() => movieToForm(location.state?.movie));

  useEffect(() => {
    if (location.state?.movie) {
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location.pathname, location.state, navigate]);

  const updateField = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const startEditing = (movie) => {
    setEditingId(movie.id);
    setForm(movieToForm(movie));
  };

  const submit = (event) => {
    event.preventDefault();
    const movie = { ...form, prix: Number(form.prix), image: form.image.trim() };
    if (editingId) {
      dispatch(ModifierMoves({ ...movie, id: editingId }));
    } else {
      dispatch(AddMoves(movie));
    }
    setEditingId(null);
    setForm(emptyMovie);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setForm(emptyMovie);
  };

  return (
    <main>
      <h1>Gestion des films</h1>
      <form onSubmit={submit}>
        <h2>{editingId ? "Modifier un film" : "Ajouter un film"}</h2>
        <label>
          Titre
          <input name="name" value={form.name} onChange={updateField} required />
        </label>
        <label>
          Description
          <textarea name="desc" value={form.desc} onChange={updateField} />
        </label>
        <label>
          Prix (DH)
          <input
            name="prix"
            type="number"
            min="0"
            value={form.prix}
            onChange={updateField}
            required
          />
        </label>
        <label>
          Durée
          <input name="dure" value={form.dure} onChange={updateField} />
        </label>
        <label>
          Image (URL)
          <input name="image" type="url" value={form.image} onChange={updateField} />
        </label>
        <button type="submit">{editingId ? "Enregistrer" : "Ajouter"}</button>
        {editingId && (
          <button type="button" onClick={cancelEditing}>
            Annuler
          </button>
        )}
      </form>

      <h2>Films ({movies.length})</h2>
      {movies.map((movie) => (
        <article key={movie.id}>
          <h3>{movie.name}</h3>
          <p>{movie.prix} DH</p>
          <button type="button" onClick={() => startEditing(movie)}>
            Modifier
          </button>
          <button
            type="button"
            onClick={() => dispatch(DeleteMoves(movie.id))}
          >
            Supprimer
          </button>
        </article>
      ))}
    </main>
  );
}
