"use client";
import { createContext, useContext, useState, useEffect } from "react";

const RecipeContext = createContext();

export function RecipeProvider({ children }) {
  const [recipes, setRecipes] = useState([]);

  // Persist recipes in localStorage
  useEffect(() => {
    const stored = localStorage.getItem("recipes");
    if (stored) setRecipes(JSON.parse(stored));
  }, []);
  useEffect(() => {
    localStorage.setItem("recipes", JSON.stringify(recipes));
  }, [recipes]);

  return (
    <RecipeContext.Provider value={{ recipes, setRecipes }}>
      {children}
    </RecipeContext.Provider>
  );
}

export function useRecipes() {
  return useContext(RecipeContext);
}
