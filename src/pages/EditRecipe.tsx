import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Recipe } from "../types/Recipe";
import { useRecipeStore } from "../store/recipeStore";
import ImagePicker from "../components/ImagePicker.tsx";
import Loading from "../components/Loading"; 

const EditRecipe = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const recipes = useRecipeStore((state) => state.recipes);
  const loading = useRecipeStore((state) => state.loading);
  const editRecipe = useRecipeStore((state) => state.editRecipe);
  const recipe = recipes.find((item) => item.id === Number(id));

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setimage] = useState("");
  const [category, setCategory] = useState("Breakfast");
  const [prepTime, setPrepTime] = useState("10");
  const [cookTime, setCookTime] = useState("15");
  const [servings, setServings] = useState("2");
  const [difficulty, setDifficulty] = useState("Easy");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (recipe) {
      setTitle(recipe.title);
      setDescription(recipe.description);
      setimage(recipe.image ?? "");
      setCategory(recipe.category);
      setPrepTime(String(recipe.prepTime));
      setCookTime(String(recipe.cookTime));
      setServings(String(recipe.servings));
      setDifficulty(recipe.difficulty);
      setIngredients(recipe.ingredients.join("\n"));
      setInstructions(recipe.instructions.join("\n"));
    }
  }, [recipe]);

  if (loading) {
    return <Loading />;
  }

  if (!recipe) {
    return (
      <main className="page">
        <h1>Recipe not found</h1>
        <p>The recipe you are trying to edit does not exist.</p>
      </main>
    );
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (
      !title.trim() ||
      !description.trim() ||
      !ingredients.trim() ||
      !instructions.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (Number(prepTime) < 0 || Number(cookTime) < 0 || Number(servings) <= 0) {
      setError("Please enter valid preparation, cooking and serving numbers.");
      return;
    }

    const updatedRecipe: Recipe = {
      ...recipe,
      title: title.trim(),
      description: description.trim(),
      category,
      prepTime: Number(prepTime),
      cookTime: Number(cookTime),
      servings: Number(servings),
      difficulty,
      ingredients: ingredients
        .split("\n")
        .map((item) => item.trim())
        .filter((item) => item !== ""),
      instructions: instructions
        .split("\n")
        .map((item) => item.trim())
        .filter((item) => item !== ""),
        image: image.trim(),
    };

    try {
      setSaving(true);
      await editRecipe(updatedRecipe);
      navigate(`/recipes/${recipe.id}`);
    } catch {
      setError("Unable to update recipe. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="page">
      <h1>Edit Recipe</h1>

      <form className="recipe-form" onSubmit={handleSubmit}>
        <label htmlFor="title">Recipe name</label>
        <input
          id="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          required
        />

        <ImagePicker image={image} onChange={setimage} />

        <label htmlFor="category">Category</label>
        <select
          id="category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="Breakfast">Breakfast</option>
          <option value="Lunch">Lunch</option>
          <option value="Dinner">Dinner</option>
          <option value="Dessert">Dessert</option>
        </select>

        <label htmlFor="prepTime">Preparation time (minutes)</label>
        <input
          id="prepTime"
          type="number"
          min="0"
          value={prepTime}
          onChange={(event) => setPrepTime(event.target.value)}
          required
        />

        <label htmlFor="cookTime">Cooking time (minutes)</label>
        <input
          id="cookTime"
          type="number"
          min="0"
          value={cookTime}
          onChange={(event) => setCookTime(event.target.value)}
          required
        />

        <label htmlFor="servings">Servings</label>
        <input
          id="servings"
          type="number"
          min="1"
          value={servings}
          onChange={(event) => setServings(event.target.value)}
          required
        />

        <label htmlFor="difficulty">Difficulty</label>
        <select
          id="difficulty"
          value={difficulty}
          onChange={(event) => setDifficulty(event.target.value)}
        >
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>

        <label htmlFor="ingredients">Ingredients (one per line)</label>
        <textarea
          id="ingredients"
          value={ingredients}
          onChange={(event) => setIngredients(event.target.value)}
          required
        />

        <label htmlFor="instructions">Instructions (one per line)</label>
        <textarea
          id="instructions"
          value={instructions}
          onChange={(event) => setInstructions(event.target.value)}
          required
        />

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" disabled={saving}>
          {saving ? "Saving Changes..." : "Save Changes"}
        </button>
      </form>
    </main>
  );
};

export default EditRecipe;
