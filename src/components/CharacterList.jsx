import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { fetchItems, setQuery } from "../features/items/itemsSlice";

import CharacterCard from "./CharacterCard";
import Spinner from "./Spinner";
import ErrorBox from "./ErrorBox";
import "../styles/CharacterList.css";

const CharacterList = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get("q") || "";

  const {
    list,
    loadingList,
    errorList
  } = useSelector((state) => state.items);

  useEffect(() => {
    dispatch(setQuery(query));
    dispatch(fetchItems(query));
  }, [query, dispatch]);

  const handleSearch = (e) => {
    setSearchParams({ q: e.target.value });
  };

  return (
    <div className="character-list">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by name..."
          value={query}
          onChange={handleSearch}
        />
      </div>

      {loadingList && <Spinner />}
      {errorList && <ErrorBox message={errorList} />}

      {!loadingList && !errorList && list.length > 0 && (
        <ul>
          {list.map((char) => (
            <CharacterCard key={char.id} character={char} />
          ))}
        </ul>
      )}

      {!loadingList && !errorList && list.length === 0 && query && (
        <p>No characters found.</p>
      )}
    </div>
  );
};

export default CharacterList;
