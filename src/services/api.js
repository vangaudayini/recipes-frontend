const API_BASE = "http://localhost:8080/api/v1";

export async function searchRecipes(keyword) {
  const res = await fetch(`${API_BASE}/recipes/search?keyword=${encodeURIComponent(keyword)}`);
  if (!res.ok) throw new Error("Search failed");
  return res.json();
}

export async function getRecipeById(id) {
  const res = await fetch(`${API_BASE}/recipes/${id}`);
  if (!res.ok) throw new Error("Recipe not found");
  return res.json();
}
