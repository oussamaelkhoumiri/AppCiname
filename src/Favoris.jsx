// src/Favoris.jsx
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function Favoris() {
  const { Favoris } = useSelector((state) => state.user);
  if (Favoris.length === 0) {
    return <p>Ma 3ndk ta favori.</p>;}
  return (
    <div>
      <h2>Mes favoris ({Favoris.length})</h2>
    {Favoris.map((f) => (
      <div key={f.id}>
      <img src={f.img} alt={f.name} width="150" />
      <h3>{f.name}</h3>
      <p>Prix : {f.prix} DH</p>
    <Link to={`/details/${f.id}`}>Details</Link>
  </div> 
))}
 </div>
);}
export default Favoris;