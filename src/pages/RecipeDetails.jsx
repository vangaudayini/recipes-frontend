import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getRecipeById } from "../services/api";

export default function RecipeDetails() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    async function load() {
      const r = await getRecipeById(id);
      setRecipe(r);
    }
    load();
  }, [id]);

  if (!recipe) return <div>Loading...</div>;

  return (
    <div className="details">
      <Link to="/" className="back">← Back</Link>
      <h2>{recipe.name}</h2>
      <div className="meta">
        <span className="chip">#{recipe.id}</span>
        <span className="chip">{recipe.cuisine}</span>
        <span className="chip">{recipe.difficulty}</span>
      </div>
      {recipe.image && (
        <div className="image-wrap">
          <img src={recipe.image} alt={recipe.name} />
        </div>
      )}
      <p><strong>Calories per serving:</strong> {recipe.caloriesPerServing ?? "N/A"}</p>
    </div>
  );
}
