
import { create } from "zustand";
import type { Recipe } from "../types/Recipe";
import { getRecipes, createRecipe, updateRecipe, deleteRecipe } from "../services/recipeservice";
import { persist } from "zustand/middleware";

interface RecipeStore {
  recipes: Recipe[];
  loading: boolean;
  error: string | null;
  hasLoaded: boolean;
  favouriteIds: number[];
  fetchRecipes: () => Promise<void>;
  addRecipe: (recipe: Recipe) => Promise<void>;
  editRecipe: (recipe: Recipe) => Promise<void>;
  removeRecipe: (id: number) => Promise<void>;
  toggleFavourite: (id: number) => void;
}

export const useRecipeStore = create<RecipeStore>()(
  persist(
    (set, get) => ({
      recipes: [],
      loading: false,
      error: null,
      hasLoaded: false,
      favouriteIds: [],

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
          favouriteIds: state.favouriteIds.filter(
            (favouriteId) => favouriteId !== deletedId
          ),
        }));
      },

      toggleFavourite: (id) => {
        set((state) => ({
          favouriteIds: state.favouriteIds.includes(id)
            ? state.favouriteIds.filter(
                (favouriteId) => favouriteId !== id
              )
            : [...state.favouriteIds, id],
        }));
      },
    }),
    {
      name: "recipes",
      partialize: (state) => ({
        recipes: state.recipes,
        favouriteIds: state.favouriteIds,
        hasLoaded: state.hasLoaded,
      }),
    }
  )
);
