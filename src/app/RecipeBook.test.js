import { render, screen, fireEvent } from "@testing-library/react";
import RecipeBook from "./RecipeBook";

describe("RecipeBook", () => {
  it("renders banner and form", () => {
    render(<RecipeBook />);
    expect(screen.getByText(/Recipes/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Title/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Ingredients/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Instructions/i)).toBeInTheDocument();
  });

  it("can add a recipe", () => {
    render(<RecipeBook />);
    fireEvent.change(screen.getByPlaceholderText(/Title/i), { target: { value: "Cake" } });
    fireEvent.change(screen.getByPlaceholderText(/Ingredients/i), { target: { value: "flour,sugar" } });
    fireEvent.change(screen.getByPlaceholderText(/Instructions/i), { target: { value: "Mix and bake" } });
    fireEvent.click(screen.getByText(/Add Recipe/i));
    expect(screen.getByText(/Cake/i)).toBeInTheDocument();
    expect(screen.getByText(/flour, sugar/i)).toBeInTheDocument();
    expect(screen.getByText(/Mix and bake/i)).toBeInTheDocument();
  });

  it("can edit and update a recipe", () => {
    render(<RecipeBook />);
    fireEvent.change(screen.getByPlaceholderText(/Title/i), { target: { value: "Cake" } });
    fireEvent.change(screen.getByPlaceholderText(/Ingredients/i), { target: { value: "flour,sugar" } });
    fireEvent.change(screen.getByPlaceholderText(/Instructions/i), { target: { value: "Mix and bake" } });
    fireEvent.click(screen.getByText(/Add Recipe/i));
    fireEvent.click(screen.getByText(/Edit/i));
    fireEvent.change(screen.getByPlaceholderText(/Title/i), { target: { value: "Pie" } });
    fireEvent.click(screen.getByText(/Update Recipe/i));
    expect(screen.getByText(/Pie/i)).toBeInTheDocument();
    expect(screen.queryByText(/Cake/i)).not.toBeInTheDocument();
  });

  it("can delete a recipe", () => {
    render(<RecipeBook />);
    fireEvent.change(screen.getByPlaceholderText(/Title/i), { target: { value: "Cake" } });
    fireEvent.change(screen.getByPlaceholderText(/Ingredients/i), { target: { value: "flour,sugar" } });
    fireEvent.change(screen.getByPlaceholderText(/Instructions/i), { target: { value: "Mix and bake" } });
    fireEvent.click(screen.getByText(/Add Recipe/i));
    fireEvent.click(screen.getByText(/Delete/i));
    expect(screen.queryByText(/Cake/i)).not.toBeInTheDocument();
  });
});
