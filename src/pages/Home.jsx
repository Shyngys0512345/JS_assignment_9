import React from "react";

const Home = () => (
  <div style={{ textAlign: "center", padding: "20px" }}>
    <h1>Welcome to Rick and Morty Info</h1>
    <p>Explore characters, see details, and learn more about your favorite characters.</p>
    <img
      src="https://rickandmortyapi.com/api/character/avatar/1.jpeg"
      alt="Rick"
      style={{ borderRadius: "12px", marginTop: "20px" }}
    />
  </div>
);

export default Home;
