import type { Recipe } from "../types/Recipe";
import { Link } from "react-router-dom";

interface RecipeCardProps{
    recipe: Recipe;
}

const RecipeCard = ({ recipe }: RecipeCardProps) => {
    return (
        <article className="recipe-card">
            <div className="recipe-card-content">
                <span className = "recipe-category">
                    {recipe.category}
                </span>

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
                <p>
                    Difficulty: {recipe.difficulty}
                </p>
                <Link to={`/recipes/${recipe.id}`} className="view-recipe-link">
                    View Recipe
                </Link>
            </div>
        </article>
    );
};

export default RecipeCard;