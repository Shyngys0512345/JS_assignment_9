import React from "react";
import { Link } from "react-router-dom";
import "../styles/CharacterCard.css";

const CharacterCard = ({ character }) => (
  <li className="character-card">
    <img src={character.image} alt={character.name} />
    <h3>{character.name}</h3>
    <p>Status: {character.status}</p>
    <p>Species: {character.species}</p>
    <Link to={`/items/${character.id}`}>View Details</Link>
  </li>
);

export default CharacterCard;
