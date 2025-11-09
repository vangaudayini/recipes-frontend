import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { searchRecipes } from "../services/api";

function useDebounce(fn, delay = 300) {
  const timer = useRef();
  return (...args) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => fn(...args), delay);
  };
}

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const containerRef = useRef(null);

  const fetchDebounced = useDebounce(async (q) => {
    if (!q || q.length < 3) {
      setResults([]);
      setOpen(false);
      return;
    }
    try {
      const res = await searchRecipes(q);
      setResults(Array.isArray(res) ? res : []);
      setOpen(true);
    } catch (e) {
      console.error("Search error", e);
      setResults([]);
      setOpen(false);
    }
  }, 300);

  useEffect(() => {
    fetchDebounced(query);
  }, [query]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const handle = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    window.addEventListener("click", handle);
    return () => window.removeEventListener("click", handle);
  }, []);

  const onSelect = (id) => {
    setOpen(false);
    setQuery("");
    navigate(`/recipes/${id}`);
  };

  return (
    <div className="search-container" ref={containerRef}>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search recipes by name or cuisine..."
        className="search-input"
      />
      {open && results.length > 0 && (
        <ul className="dropdown">
          {results.map((r) => (
            <li key={r.id} className="dropdown-item" onClick={() => onSelect(r.id)}>
              <div className="item-id">#{r.id}</div>
              <div className="item-main">
                <div className="item-name">{r.name}</div>
                <div className="item-cuisine">{r.cuisine}</div>
              </div>
            </li>
          ))}
        </ul>
      )}
      {open && results.length === 0 && (
        <div className="dropdown empty">No recipes found</div>
      )}
    </div>
  );
}
