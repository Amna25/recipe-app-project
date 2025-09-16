"use client";
import Dropdown from "react-bootstrap/Dropdown";
import { Recipe } from "./Recipe";
import { useState, useEffect } from "react";
import { useRecipes } from "./RecipeContext";
import { PencilIcon, TrashIcon } from "@heroicons/react/24/outline";


export default function CategoryRecipeList({ category, showFormOnly = false, onCloseForm, onEdit, editRecipeId }) {
  const { recipes, setRecipes } = useRecipes();
  const [form, setForm] = useState({ title: "", ingredients: "", instructions: "" });
  const [editId, setEditId] = useState(editRecipeId ?? null);

  // Sync form state with editRecipeId
  useEffect(() => {
    if (editRecipeId) {
      const recipe = recipes.find((r) => r.id === editRecipeId);
      setForm({
        title: recipe?.title ?? "",
        ingredients: Array.isArray(recipe?.ingredients) ? recipe.ingredients.join(",") : "",
        instructions: recipe?.instructions ?? "",
      });
      setEditId(editRecipeId);
    } else {
      setForm({ title: "", ingredients: "", instructions: "" });
      setEditId(null);
    }
  }, [editRecipeId, recipes]);

  // Filter recipes by category
  const filtered = category === "All recipes"
    ? recipes
    : recipes.filter((r) => r.category === category);

  // Add or Update Recipe
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      setRecipes((prev) =>
        prev.map((r) =>
          r.id === editId
            ? new Recipe({ ...r, ...form, ingredients: form.ingredients.split(","), category })
            : r
        )
      );
      setEditId(null);
      if (onCloseForm) onCloseForm();
    } else {
      setRecipes((prev) => [
        ...prev,
        new Recipe({
          id: crypto.randomUUID(),
          title: form.title,
          ingredients: form.ingredients.split(","),
          instructions: form.instructions,
          category,
        }),
      ]);
      if (onCloseForm) onCloseForm();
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
    onEdit?.(id);
  };

  // Delete Recipe
  const handleDelete = (id) => {
    setRecipes((prev) => prev.filter((r) => r.id !== id));
    if (editId === id) setEditId(null);
  };

  return (
    <section className="w-full max-w-xl mx-auto p-4 bg-white rounded shadow">
      {showFormOnly ? (
        <>
          <h2 className="text-2xl font-bold mb-4">{editId ? "Edit baking recipe" : "Add new baking recipe"}</h2>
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
            <div className="flex gap-2">
              <button type="submit" className="bg-blue-600 text-white rounded px-4 py-2">
                {editId ? `Update ${category}` : `Add new ${category.toLowerCase()} recipe`}
              </button>
              <button type="button" onClick={onCloseForm} className="bg-gray-300 rounded px-4 py-2">Cancel</button>
            </div>
          </form>
        </>
      ) : (
        <>
          <h2 className="text-2xl font-bold mb-4">{{category}} Recipes</h2>
          <ul className="space-y-4">
            {filtered.map((r) => (
              <li key={r.id ? r.id.toString() : Math.random().toString()} className="border rounded p-3">
                <Dropdown>
                  <Dropdown.Toggle variant="light" className="w-100 text-start font-semibold text-lg">
                    {r.title}
                  </Dropdown.Toggle>
                  <Dropdown.Menu className="w-100 p-3">
                    <div><strong>Ingredients:</strong> {Array.isArray(r.ingredients) ? r.ingredients.join(", ") : ""}</div>
                    <div><strong>Instructions:</strong> {r.instructions}</div>
                  </Dropdown.Menu>
                </Dropdown>
                <div className="flex gap-2 mt-2 justify-end">
                  <button onClick={() => handleEdit(r.id)} className="bg-warning rounded px-2 py-1 flex items-center" title="Edit">
                    <PencilIcon className="w-5 h-5" />
                  </button>
                  <button onClick={() => handleDelete(r.id)} className="bg-danger text-white rounded px-2 py-1 flex items-center" title="Delete">
                    <TrashIcon className="w-5 h-5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
