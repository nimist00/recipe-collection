import { create } from "zustand";
import type { Recipe } from "../types/Recipe";
import { getRecipes, createRecipe, updateRecipe, deleteRecipe } from "../services/recipeservice";

interface RecipeStore {
  recipes: Recipe[];
  loading: boolean;
  error: string | null;
  hasLoaded: boolean;

  fetchRecipes: () => Promise<void>;
  addRecipe: (recipe: Recipe) => Promise<void>;
  editRecipe: (recipe: Recipe) => Promise<void>;
  removeRecipe: (id: number) => Promise<void>;
}

export const useRecipeStore = create<RecipeStore>((set, get) => ({
  recipes: [],
  loading: false,
  error: null,
  hasLoaded: false,

  fetchRecipes: async () => {
    if (get().hasLoaded) return;
    set({ loading: true, error: null });
    try {
      const data = await getRecipes();
      set({
        recipes: data,
        loading: false,
        hasLoaded: true,
      });
    } catch {
      set({
        error: "Unable to load recipes.",
        loading: false,
      });
    }
  },

  addRecipe: async (recipe) => {
    const newRecipe = await createRecipe(recipe);
    set((state) => ({
      recipes: [...state.recipes, newRecipe],
    }));
  },

  editRecipe: async (updatedRecipe) => {
    const savedRecipe = await updateRecipe(updatedRecipe);
    set((state) => ({
      recipes: state.recipes.map((recipe) =>
        recipe.id === savedRecipe.id ? savedRecipe : recipe
      ),
    }));
  },

  removeRecipe: async (id) => {
    const deletedId = await deleteRecipe(id);
    set((state) => ({
      recipes: state.recipes.filter(
        (recipe) => recipe.id !== deletedId
      ),
    }));
  },
}));