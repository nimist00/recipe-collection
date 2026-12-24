import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Recipe } from "../types/Recipe";
import { useRecipeStore } from "../store/recipeStore";
import ImagePicker from "../components/ImagePicker.tsx";
import type { FormEvent } from "react";

const AddRecipe = () => {
  const navigate = useNavigate();

  const addRecipe = useRecipeStore((state) => state.addRecipe);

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

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Recipe title is required.");
      return;
    }

    if (!description.trim()) {
      setError("Recipe description is required.");
      return;
    }

    if (!ingredients.trim()) {
      setError("Please enter the ingredients.");
      return;
    }

    if (!instructions.trim()) {
      setError("Please enter the instructions.");
      return;
    }

    if (Number(prepTime) < 0 || Number(cookTime) < 0 || Number(servings) <= 0) {
      setError("Please enter valid preparation, cooking and serving numbers.");
      return;
    }

    const newRecipe: Recipe = {
      id: Date.now(),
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
        image:image.trim(),
    };

    try {
      setSaving(true);
      await addRecipe(newRecipe);
      navigate("/recipes");
    } catch {
      setError("Unable to add recipe. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="page">
      <h1>Add a Recipe</h1>
      <p>Enter the details of your new recipe below.</p>

      <form className="recipe-form" onSubmit={handleSubmit}>
        <label htmlFor="title">Recipe name</label>
        <input
          id="title"
          type="text"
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

        <label htmlFor="ingredients">
          Ingredients (put each ingredient on a new line)
        </label>
        <textarea
          id="ingredients"
          value={ingredients}
          onChange={(event) => setIngredients(event.target.value)}
          required
        />

        <label htmlFor="instructions">
          Instructions (put each step on a new line)
        </label>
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
          {saving ? "Adding Recipe..." : "Add Recipe"}
        </button>
      </form>
    </main>
  );
};

export default AddRecipe;
