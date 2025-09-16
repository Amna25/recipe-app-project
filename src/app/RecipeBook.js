
"use client";
import { Recipe } from "./Recipe";
import { useState } from "react";

export default function RecipeBook() {
  const [recipes, setRecipes] = useState([]);
  const [form, setForm] = useState({ title: "", ingredients: "", instructions: "" });
  const [editId, setEditId] = useState(null);

  // Add or Update Recipe
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      setRecipes((prev) =>
        prev.map((r) =>
          r.id === editId
            ? new Recipe({ ...r, ...form, ingredients: form.ingredients.split(",") })
            : r
        )
      );
      setEditId(null);
    } else {
      setRecipes((prev) => [
        ...prev,
        new Recipe({
          id: Symbol(),
          title: form.title,
          ingredients: form.ingredients.split(","),
          instructions: form.instructions,
        }),
      ]);
    }
    setForm({ title: "", ingredients: "", instructions: "" });
  };

  // Edit Recipe
  const handleEdit = (id) => {
    const recipe = recipes.find((r) => r.id === id);
    setForm({
      title: recipe?.title ?? "",
      ingredients: recipe?.ingredients?.join(",") ?? "",
      instructions: recipe?.instructions ?? "",
    });
    setEditId(id);
  };

  // Delete Recipe
  const handleDelete = (id) => {
    setRecipes((prev) => prev.filter((r) => r.id !== id));
    if (editId === id) setEditId(null);
  };

  return (
    <section className="w-full max-w-xl mx-auto p-4 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Recipes</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 mb-6">
        <input
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
          className="border rounded px-2 py-1"
          required
        />
        <input
          type="text"
          placeholder="Ingredients (comma separated)"
          value={form.ingredients}
          onChange={(e) => setForm((f) => ({ ...f, ingredients: e.target.value }))}
          className="border rounded px-2 py-1"
          required
        />
        <textarea
          placeholder="Instructions"
          value={form.instructions}
          onChange={(e) => setForm((f) => ({ ...f, instructions: e.target.value }))}
          className="border rounded px-2 py-1"
          required
        />
        <button type="submit" className="bg-blue-600 text-white rounded px-4 py-2">
          {editId ? "Update" : "Add"} Recipe
        </button>
        {editId && (
          <button type="button" onClick={() => { setEditId(null); setForm({ title: "", ingredients: "", instructions: "" }); }} className="bg-gray-300 rounded px-4 py-2">Cancel Edit</button>
        )}
      </form>
      <ul className="space-y-4">
        {recipes.map((r) => (
          <li key={r.id.toString()} className="border rounded p-3">
            <h3 className="font-semibold text-lg">{r.title}</h3>
            <p><strong>Ingredients:</strong> {Array.isArray(r.ingredients) ? r.ingredients.join(", ") : ""}</p>
            <p><strong>Instructions:</strong> {r.instructions}</p>
            <div className="flex gap-2 mt-2">
              <button onClick={() => handleEdit(r.id)} className="bg-yellow-400 rounded px-2 py-1">Edit</button>
              <button onClick={() => handleDelete(r.id)} className="bg-red-500 text-white rounded px-2 py-1">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
