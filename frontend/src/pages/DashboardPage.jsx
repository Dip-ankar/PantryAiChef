import React, { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { generateRecipe } from "../api/recipeService";
import RecipeDisplay from "../components/RecipeDisplay";
import RecipeSkeleton from "../components/RecipeSkeleton";
import { useLocation } from "react-router-dom";

const DashboardPage = () => {
  const { user } = useAuth();
  const location = useLocation();

  // 🧠 User Preferences State
  const [preferences, setPreferences] = useState({
    diet: "None",
    cuisine: "",
    recipeName: "",
    mealTime: "",
    spice: "",
    servings: 1,
    timeLimit: "",
    allergies: [],
    include: "",
    exclude: "",
  });

  // ⚙️ Recipe, Loading, and Error States
  const [generatedRecipe, setGeneratedRecipe] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // 🧩 If recipe name is passed via navigation (from another page)
  useEffect(() => {
    const recipeNameToGenerate = location.state?.recipeName;
    if (recipeNameToGenerate) {
      handleGenerateByName(recipeNameToGenerate);
    }
    // Reset history state
    window.history.replaceState({}, document.title);
  }, [location]);

  // 📌 Handle Form Input Changes
  const handleChange = (e) => {
    setPreferences({ ...preferences, [e.target.name]: e.target.value });
  };

  // 🔍 Generate Recipe by Name (from navigation)
  const handleGenerateByName = async (name) => {
    setIsLoading(true);
    setError("");
    setGeneratedRecipe(null);

    try {
      const { data } = await generateRecipe({ recipeName: name });
      console.log("Generated recipe data:", data);
      setGeneratedRecipe(data);
    } catch (err) {
      console.error(err);
      setError("Sorry, we couldn't generate that specific recipe.");
    }

    setIsLoading(false);
  };

  // 🍳 Handle Manual Recipe Generation (form submit)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setGeneratedRecipe(null);

    try {
      const { data } = await generateRecipe(preferences);
      console.log("Generated recipe data:", data);
      setGeneratedRecipe(data);
    } catch (err) {
      console.error(err);
      setError(
        "Sorry, we couldn't generate a recipe. The AI might be busy. Please try again."
      );
    }

    setIsLoading(false);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white p-8">
      {/* 🧑‍🍳 Header */}
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-teal-400">
          Welcome back, {user.name || "Chef"}! 👩‍🍳
        </h1>
        <p className="text-lg text-gray-300 mt-2">
          Let’s cook up something delicious today.
        </p>
      </div>

      {/* 🧾 Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Image */}
        <div className="hidden lg:block">
          <img
            src="https://images.unsplash.com/photo-1712262749805-aa88580166ec?q=80&w=687&auto=format&fit=crop"
            alt="Cooking Inspiration"
            className="w-full h-full object-cover rounded-2xl shadow-lg"
          />
        </div>

        {/* Form Section */}
        <div className="lg:col-span-2 bg-white text-gray-800 p-8 rounded-2xl shadow-lg">
          <h2 className="text-2xl text-center font-bold mb-2">
            🍽️ Create a New Meal
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Diet */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Dietary Needs / Meal Type
              </label>
              <select
                name="diet"
                value={preferences.diet}
                onChange={handleChange}
                className="w-full mt-1 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-400"
              >
                <option value="None">None</option>
                <option value="Vegetarian">Vegetarian</option>
                <option value="Vegan">Vegan</option>
                <option value="Non-Veg">Non-Veg</option>
                <option value="High-Protein">High-Protein</option>
              </select>
            </div>

            {/* Recipe Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Recipe Name
              </label>
              <input
                type="text"
                name="recipeName"
                value={preferences.recipeName}
                onChange={handleChange}
                placeholder="e.g., Paneer Butter Masala"
                className="w-full mt-1 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-400"
              />
            </div>

            {/* Cuisine */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Cuisine Preference
              </label>
              <input
                type="text"
                name="cuisine"
                value={preferences.cuisine}
                onChange={handleChange}
                placeholder="e.g., Indian, Chinese, Italian"
                className="w-full mt-1 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-400"
              />
            </div>

            {/* Meal Time */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Meal Time
              </label>
              <select
                name="mealTime"
                value={preferences.mealTime}
                onChange={handleChange}
                className="w-full mt-1 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-400"
              >
                <option value="">Select...</option>
                <option value="Breakfast">Breakfast</option>
                <option value="Lunch">Lunch</option>
                <option value="Dinner">Dinner</option>
                <option value="Snack">Snack</option>
              </select>
            </div>

            {/* Spice Level */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Spice Level
              </label>
              <select
                name="spice"
                value={preferences.spice}
                onChange={handleChange}
                className="w-full mt-1 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-400"
              >
                <option value="">Select...</option>
                <option value="Mild">Mild</option>
                <option value="Medium">Medium</option>
                <option value="Spicy">Spicy</option>
              </select>
            </div>

            {/* Servings */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Servings
              </label>
              <input
                type="number"
                name="servings"
                min="1"
                max="10"
                value={preferences.servings}
                onChange={handleChange}
                className="w-full mt-1 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-400"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 bg-teal-400 text-white font-semibold rounded-xl shadow hover:bg-teal-500 transition duration-300 disabled:bg-gray-400"
            >
              {isLoading ? "Creating Your Masterpiece..." : "Generate Recipe"}
            </button>
          </form>
        </div>
      </div>

      {/* 🧾 Recipe Output */}
      <div className="mt-12">
        {isLoading && <RecipeSkeleton />}
        {error && (
          <p className="text-center text-red-500 bg-red-100 p-4 rounded-lg">
            {error}
          </p>
        )}
        {generatedRecipe && <RecipeDisplay recipe={generatedRecipe} />}
      </div>
    </div>
  );
};

export default DashboardPage;
