import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { fetchItemById } from "../features/items/itemsSlice";
import Spinner from "../components/Spinner";
import ErrorBox from "../components/ErrorBox";
import "../styles/CharacterDetails.css";

const CharacterDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { selectedItem: character, loadingItem, errorItem } = useSelector(
    (state) => state.items
  );

  useEffect(() => {
    dispatch(fetchItemById(id));
  }, [id, dispatch]);

  if (loadingItem) return <Spinner />;
  if (errorItem) return <ErrorBox message={errorItem} />;
  if (!character) return <p>Character not found</p>;

  return (
    <div className="character-details-card">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="header">
        <img src={character.image} alt={character.name} />
        <h2>{character.name}</h2>
      </div>

      <div className="details-grid">
        <div className="detail"><span>Status:</span> {character.status}</div>
        <div className="detail"><span>Species:</span> {character.species}</div>
        <div className="detail"><span>Gender:</span> {character.gender}</div>
        <div className="detail"><span>Origin:</span> {character.origin.name}</div>
        <div className="detail"><span>Location:</span> {character.location.name}</div>
        <div className="detail"><span>Type:</span> {character.type || "N/A"}</div>
        <div className="detail"><span>Episodes:</span> {character.episode.length}</div>
      </div>
    </div>
  );
};

export default CharacterDetails;
