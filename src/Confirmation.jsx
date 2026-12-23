import { nanoid } from "@reduxjs/toolkit";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { QRCodeSVG } from "qrcode.react";
import { AddReseration } from "./UserActions";

const overlayStyle = {
  position: "fixed",
  inset: 0,
  zIndex: 1000,
  display: "grid",
  placeItems: "center",
  padding: 16,
  backgroundColor: "rgba(0, 0, 0, 0.6)",
};

const dialogStyle = {
  maxWidth: 520,
  width: "100%",
  maxHeight: "90vh",
  overflowY: "auto",
  padding: 24,
  backgroundColor: "#fff",
  color: "#111",
  borderRadius: 8,
};

export function Confirmation({ movie, onClose }) {
  const [receipt, setReceipt] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const dispatch = useDispatch();
  const reservations = useSelector((state) => state.user.Reservation);

  const demoOccupied = new Set(["A4", "A5", "C2", "C3", "D8", "F6", "G1", "G10", "H7"]);
  const occupiedSeats = new Set(demoOccupied);

  reservations.forEach((reservation) => {
    if (reservation.movieId === movie.id) {
      (reservation.seats || []).forEach((seat) => occupiedSeats.add(seat));
    }
  });

  const rows = ["A", "B", "C", "D", "E", "F", "G", "H"];
  const seatsPerRow = 10;
  const total = selectedSeats.length * Number(movie.prix);

  const toggleSeat = (seat) => {
    if (occupiedSeats.has(seat)) return;
    setSelectedSeats((current) =>
      current.includes(seat)
        ? current.filter((item) => item !== seat)
        : [...current, seat]
    );
  };

  const confirm = () => {
    if (selectedSeats.length === 0) return;

    const reservation = {
      ...movie,
      id: nanoid(),
      movieId: movie.id,
      seats: [...selectedSeats],
      total: selectedSeats.length * Number(movie.prix),
      numero: "RES-" + Date.now().toString().slice(-6),
      date: new Date().toLocaleString(),
    };
    dispatch(AddReseration(reservation));
    setReceipt(reservation);
  };

  if (receipt) {
    return (
      <div style={overlayStyle} onClick={onClose}>
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="receipt-title"
          style={dialogStyle}
          onClick={(event) => event.stopPropagation()}
        >
          <h2 id="receipt-title">Recu de Film</h2>
          <p>N: {receipt.numero}</p>
          <p>Film: {receipt.name}</p>
          <p>Prix: {receipt.prix} DH</p>
          <p>Places: {receipt.seats.join(", ")}</p>
          <p>Total: {receipt.total} DH</p>
          <p>Date: {receipt.date}</p>
          <QRCodeSVG
            value={JSON.stringify({
              Numero: receipt.numero,
              Film: receipt.name,
              Places: receipt.seats.join(", "),
              Total: receipt.total,
              Date: receipt.date,
            })}
            size={150}
          />
          <button type="button" onClick={onClose}>Fermer</button>
        </div>
      </div>
    );
  }
  return (
    <div style={overlayStyle} onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirmation-title"
        style={dialogStyle}
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="confirmation-title">Confirme la reservation ?</h2>
        <img
          src={movie.image || movie.img}
          alt={movie.name}
          style={{ maxWidth: "100%" }}
        />
        <p>Film: {movie.name}</p>
        <p>Prix: {movie.prix} DH</p>
        <h3>Choisissez vos places</h3>
        <div
        style={{
          width: "80%",
          margin: "0 auto 16px",
          padding: "6px",
          borderRadius: "50%",
          background: "linear-gradient(90deg, #ddd, #fff)",
          textAlign: "center",
          color: "#555",
          fontSize: 12,
        }}
        >
        Ecran
        </div>
        <div style={{ display: "grid", gap: 8, justifyContent: "center" }}>
        {rows.map((row) => (
          <div key={row} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <strong style={{ width: 16 }}>{row}</strong>
            {Array.from({ length: seatsPerRow }, (_, index) => {
              const number = index + 1;
              const seat = `${row}${number}`;
              const occupied = occupiedSeats.has(seat);
              const selected = selectedSeats.includes(seat);

              return (
                <button
                  key={seat}
                  type="button"
                  aria-label={`Place ${seat}${occupied ? " occupee" : ""}`}
                  disabled={occupied}
                  onClick={() => toggleSeat(seat)}
                  style={{
                    width: 30,
                    height: 30,
                    padding: 0,
                    border: "1px solid",
                    borderRadius: "8px 8px 3px 3px",
                    background: occupied ? "#b91c1c" : selected ? "#2563eb" : "#e5e7eb",
                    color: occupied || selected ? "#fff" : "#111",
                    cursor: occupied ? "not-allowed" : "pointer",
                  }}
                >
                  {number}
                </button>
              );
            })}
          </div>
        ))}
        </div>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", margin: "12px 0" }}>
        <span><span style={{ color: "#e5e7eb" }}>■</span> Disponible</span>
        <span><span style={{ color: "#2563eb" }}>■</span> Selectionnee</span>
        <span><span style={{ color: "#b91c1c" }}>■</span> Occupee</span>
        </div>
        <p>
        Places: {selectedSeats.length ? selectedSeats.join(", ") : "Aucune"}
        </p>
        <p><strong>Total: {total} DH</strong></p>
        <button type="button" onClick={confirm} disabled={selectedSeats.length === 0}>
        Confirme
        </button>
        <button type="button" onClick={onClose}>Annuler</button>
      </div>
    </div>
  );
}