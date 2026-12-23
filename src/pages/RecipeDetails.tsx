import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import type { Recipe } from "../types/Recipe";
import { getRecipes } from "../services/recipeservice";

const RecipeDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const recipes = await getRecipes();

        const selectedRecipe = recipes.find(
          (item) => item.id === Number(id)
        );

        if (!selectedRecipe) {
          setError("Recipe not found.");
        } else {
          setRecipe(selectedRecipe);
        }
      } catch {
        setError("Unable to load this recipe.");
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  if (loading) {
    return <p>Loading recipe...</p>;
  }

  if (error || !recipe) {
    return <p>{error ?? "Recipe not found."}</p>;
  }

  return (
    <main className="page recipe-details">
      <h1>{recipe.title}</h1>
      <p>{recipe.description}</p>

      <div className="recipe-information">
        <span>Category: {recipe.category}</span>
        <span>Prep: {recipe.prepTime} mins</span>
        <span>Cook: {recipe.cookTime} mins</span>
        <span>Servings: {recipe.servings}</span>
        <span>Difficulty: {recipe.difficulty}</span>
      </div>

      <section>
        <h2>Ingredients</h2>
        <ul>
          {recipe.ingredients.map((ingredient, index) => (
            <li key={index}>{ingredient}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Instructions</h2>
        <ol>
          {recipe.instructions.map((instruction, index) => (
            <li key={index}>{instruction}</li>
          ))}
        </ol>
      </section>
    </main>
  );
};

export default RecipeDetails;