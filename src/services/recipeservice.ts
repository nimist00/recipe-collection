import type { Recipe } from "../types/Recipe";

export const getRecipes = async (): Promise<Recipe[]> => {
    const response = await fetch("/data/recipes.json");

    if (!response.ok) {
        throw new Error("Failed to fetch recipes");    
    }

    const data: Recipe[] = await response.json();

    return data;
}