import type { Recipe } from "../types/Recipe";

const delay = (milliseconds: number) =>
    new Promise<void>((resolve) => setTimeout(resolve, milliseconds));

export const getRecipes = async (): Promise<Recipe[]> => {
    const response = await fetch(`${import.meta.env.BASE_URL}data/recipes.json`);

    if (!response.ok) {
        throw new Error("Failed to fetch recipes");    
    }

    const data: Recipe[] = await response.json();

    return data;
}

export const createRecipe = async (
    recipe: Recipe
): Promise<Recipe> => {
    await delay(300);
    return recipe;
};

export const updateRecipe = async (
    recipe: Recipe
): Promise<Recipe> => {
    await delay(300);
    return recipe;
};

export const deleteRecipe = async (
    id: number
): Promise<number> => {
    await delay(300);
    return id;
};