import { Routes, Route, Link, Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { Logine } from "./Login";
import { SigneUp } from "./SignUp";
import Moves from "./CardMoves";
import Details from "./DetaillsMoves";
import Admin from "./Admin";
import Favoris from "./Favoris";
import RoleRoute from "./RoleRoute";
import { Logout } from "./AuthAccunte";

function Navbar() {
  const { connexion } = useSelector((state) => state.AuthAcconte);
  const dispatch = useDispatch();

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="logo">CinéRéserve</Link>
        <nav className="nav">
          <Link to="/">Films</Link>
          {!connexion && (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup">S'inscrire</Link>
            </>
          )}
          {connexion?.role === "user" && <Link to="/favoris">Favoris</Link>}
          {connexion?.role === "admin" && <Link to="/admin">Admin</Link>}
          {connexion && (
            <>
              <span className="muted">Bonjour {connexion.name}</span>
              <button className="btn btn--ghost" onClick={() => dispatch(Logout())}>
                Déconnexion
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/login" element={<Logine />} />
          <Route path="/signup" element={<SigneUp />} />
          <Route path="/" element={<Moves />} />
          <Route path="/details/:id" element={<Details />} />
          <Route
            path="/favoris"
            element={<RoleRoute roles={["user"]}><Favoris /></RoleRoute>}
          />
          <Route
            path="/admin"
            element={<RoleRoute roles={["admin"]}><Admin /></RoleRoute>}
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </>
  );
}

export default App;