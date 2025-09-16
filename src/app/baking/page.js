

"use client";
import { useState } from "react";
import CategoryRecipeList from "../CategoryRecipeList";

export default function BakingPage() {
  const [showForm, setShowForm] = useState(false);
  const [editRecipeId, setEditRecipeId] = useState(null);
  const handleEdit = (id) => {
    setEditRecipeId(id);
    setShowForm(true);
  };
  const handleCloseForm = () => {
    setShowForm(false);
    setEditRecipeId(null);
  };
  return (
    <div className="flex flex-col items-center">
      <button
        className="bg-blue-600 text-white rounded px-4 py-2 mb-6 mt-4"
        onClick={() => { setShowForm(true); setEditRecipeId(null); }}
      >
        Add new baking recipe
      </button>
      {showForm && (
        <CategoryRecipeList
          category="Baking"
          showFormOnly={true}
          onCloseForm={handleCloseForm}
          editRecipeId={editRecipeId}
        />
      )}
      {!showForm && (
        <CategoryRecipeList
          category="Baking"
          showFormOnly={false}
          onEdit={handleEdit}
        />
      )}
    </div>
  );
}