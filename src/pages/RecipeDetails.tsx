import { Link, useParams } from "react-router-dom";
import { useRecipeStore } from "../store/recipeStore";
import { useAuthStore } from "../store/authStore";
import Loading from "../components/Loading";

const RecipeDetails = () => {
  const { id } = useParams<{ id: string }>();
  const recipes = useRecipeStore((state) => state.recipes);
  const loading = useRecipeStore((state) => state.loading);
  const recipe = recipes.find((item) => item.id === Number(id));

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (loading) {
    return <Loading />;
  }

  if (!recipe) {
    return (
      <main className="page">
        <h1>Recipe not found</h1>
        <Link to="/recipes">Return to recipes</Link>
      </main>
    );
  }

  return (
    <main className="page recipe-details">
      <h1>{recipe.title}</h1>
      <p>{recipe.description}</p>

      {recipe.image && (
        <img
          src={recipe.image}
          alt={recipe.title}
          className="recipe-details-image"
        />
      )}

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
      {isAuthenticated && (
        <Link to={`/edit-recipe/${recipe.id}`} className="edit-recipe-link">
          Edit Recipe
        </Link>
      )}
    </main>
  );
};

export default RecipeDetails;
