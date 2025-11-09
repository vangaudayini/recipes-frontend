import React, { Suspense, lazy } from "react";
import { Routes, Route, Link } from "react-router-dom";
import SearchBar from "./components/SearchBar";

const RecipeDetails = lazy(() => import("./pages/RecipeDetails"));

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <Link to="/" className="brand">Recipes App</Link>
        <SearchBar />
      </header>

      <main className="main">
        <Suspense fallback={<div className="loading">Loading...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/recipes/:id" element={<RecipeDetails />} />
          </Routes>
        </Suspense>
      </main>

      <footer className="footer">Made with ❤️ — Recipes UI</footer>
    </div>
  );
}

function Home() {
  return (
    <div className="home">
      <h2>Welcome</h2>
      <p>Type at least 3 characters in the search box to find recipes by name or cuisine.</p>
    </div>
  );
}
