
// Recipe model using public fields for compatibility
export class Recipe {
  constructor({ id, title, ingredients, instructions, category }) {
    this.id = id ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    this.title = title ?? "Untitled";
    this.ingredients = Array.isArray(ingredients) ? ingredients : [];
    this.instructions = instructions ?? "";
    this.category = category ?? "";
  }
}
