import { Link } from "react-router-dom";
import { useRecipeStore } from "../store/recipeStore";
import RecipeCard from "../components/RecipeCard";

const Favourites = () => {
  const recipes = useRecipeStore((state) => state.recipes);
  const favouriteIds = useRecipeStore(
    (state) => state.favouriteIds
  );
  const favouriteRecipes = recipes.filter((recipe) =>
    favouriteIds.includes(recipe.id)
  );

  return (
    <main className="page">
      <h1>My Favourite Recipes ♥</h1>
      <p>Here are the recipes you have saved.</p>

      {favouriteRecipes.length > 0 ? (
        <div className="recipe-gallery">
          {favouriteRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
            />
          ))}
        </div>
      ) : (
        <div className="empty-favourites">
          <h2>No favourites yet!</h2>
          <p>
            You haven't saved any favourite recipes.
            Browse the collection and add some.
          </p>

          <Link to="/recipes" className="view-recipe-link">
            Browse Recipes
          </Link>
        </div>
      )}
    </main>
  );
};

export default Favourites;