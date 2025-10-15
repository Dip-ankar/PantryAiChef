import React from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const RecipeDisplay = ({ recipe }) => {
  // ✅ Toast notification for Save button
  const handleSave = () => {
    toast.success(`Recipe "${recipe.title}" saved!`, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    });
  };

  // ✅ Ensure ingredients are always in array format
  const ingredientsArray = Array.isArray(recipe.ingredients)
    ? recipe.ingredients
    : recipe.ingredients
    ? recipe.ingredients
        .split(/\n|,|•|-/) // split by line, comma, bullet, or dash
        .map((i) => i.trim())
        .filter((i) => i.length > 0)
    : [];

  // ✅ Ensure instructions are always in array format
  const instructionsArray = Array.isArray(recipe.instructions)
    ? recipe.instructions
    : recipe.instructions
    ? recipe.instructions
        .split(/\n|\.|\d+\)|\d+\./) // split by newline, dot, or numbered steps
        .map((i) => i.trim())
        .filter((i) => i.length > 0)
    : [];

  return (
    <div className="bg-white p-8 rounded-lg shadow-md animate-fade-in">
      {/* Title & Description */}
      <h2 className="text-3xl font-bold text-gray-800 mb-2">{recipe.title}</h2>
      <p className="text-gray-600 mb-6">{recipe.description}</p>

      {/* Ingredients & Instructions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Ingredients Section */}
        <div>
          <h3 className="text-2xl font-semibold mb-4 border-b pb-2">🥦 Ingredients</h3>
          {ingredientsArray.length > 0 ? (
            <ul className="space-y-3">
              {ingredientsArray.map((ing, index) => (
                <li key={index} className="flex items-center">
                  <input
                    type="checkbox"
                    id={`ing-${index}`}
                    className="h-5 w-5 rounded border-gray-300 text-green-500 focus:ring-green-400 mr-3"
                  />
                  <label htmlFor={`ing-${index}`} className="text-gray-700 leading-relaxed">
                    {ing}
                  </label>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500 italic">No ingredients found.</p>
          )}
        </div>

        {/* Instructions Section */}
        <div>
          <h3 className="text-2xl font-semibold mb-4 border-b pb-2">👩‍🍳 Instructions</h3>
          {instructionsArray.length > 0 ? (
            <ol className="list-decimal list-inside space-y-3">
              {instructionsArray.map((step, index) => (
                <li key={index} className="text-gray-700 leading-relaxed">
                  {step}
                </li>
              ))}
            </ol>
          ) : (
            <p className="text-gray-500 italic">No instructions available.</p>
          )}
        </div>
      </div>

      {/* Save Button */}
      <div className="mt-8 text-center">
        <button
          onClick={handleSave}
          className="bg-teal-400 text-white font-bold py-2 px-6 rounded-md hover:bg-teal-600 transition duration-300"
        >
          💾 Save Recipe
        </button>
      </div>
    </div>
  );
};

export default RecipeDisplay;
