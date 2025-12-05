const API_BASE = "https://rickandmortyapi.com/api/character";

const fetchApi = async (url) => {
  try {
    const response = await fetch(url);
    
    if (response.ok) {
      return response.json();
    } else {
      const data = await response.json().catch(() => ({ error: 'Network response was not ok' }));
      throw new Error(data.error || 'Network response was not ok');
    }
  } catch (err) {
    throw new Error(err.message || 'Failed to connect to API');
  }
};

export const getCharacters = async (name = "") => {
  const url = `${API_BASE}/?name=${encodeURIComponent(name)}`;
  return await fetchApi(url);
};

export const getCharacterById = async (id) => {
  const url = `${API_BASE}/${encodeURIComponent(id)}`;
  return await fetchApi(url);
};