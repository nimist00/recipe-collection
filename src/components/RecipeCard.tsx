import type { Recipe } from "../types/Recipe";
import { Link } from "react-router-dom";
import { useRecipeStore } from "../store/recipeStore";
import { useAuthStore } from "../store/authStore";

interface RecipeCardProps {
  recipe: Recipe;
}

const RecipeCard = ({ recipe }: RecipeCardProps) => {
  const removeRecipe = useRecipeStore((state) => state.removeRecipe);
  const favouriteIds = useRecipeStore((state) => state.favouriteIds);
  const toggleFavourite = useRecipeStore((state) => state.toggleFavourite);
  const isFavourite = favouriteIds.includes(recipe.id);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${recipe.title}"`,
    );

    if (confirmed) {
      try {
        await removeRecipe(recipe.id);
      } catch {
        window.alert("Unable to delete the recipe.");
      }
    }
  };
  return (
    <article className="recipe-card">
      <div className="recipe-card-content">
        <span className="recipe-category">{recipe.category}</span>

        <h3>{recipe.title}</h3>
        <p>{recipe.description}</p>

        {recipe.image && (
          <img className="recipe-image" src={recipe.image} alt={recipe.title} />
        )}

        <div className="recipe-information">
          <span>Prep: {recipe.prepTime} mins</span>
          <span>Cook: {recipe.cookTime} mins</span>
          <span>Servings: {recipe.servings}</span>
        </div>
        <p>Difficulty: {recipe.difficulty}</p>
        <div className="recipe-card-actions">
          <Link to={`/recipes/${recipe.id}`} className="view-recipe-link">
            View Recipe
          </Link>
          {isAuthenticated && (
            <button
              type="button"
              className={`favourite-button ${
                isFavourite ? "is-favourite" : ""
              }`}
              onClick={() => toggleFavourite(recipe.id)}
              aria-pressed={isFavourite}
            >
              {isFavourite ? "♥ Favourited" : "♡ Add to Favourites"}
            </button>
          )}
          {isAuthenticated && (
            <>
              <Link
                to={`/edit-recipe/${recipe.id}`}
                className="edit-recipe-link"
              >
                Edit
              </Link>

              <button
                type="button"
                className="delete-recipe-button"
                onClick={handleDelete}
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  );
};

export default RecipeCard;
