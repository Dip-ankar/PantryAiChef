import React, { useState } from "react";
import { generateIdeas } from "../api/recipeService";

const vegetablesAndSpices = [
  "Tomato", "Onion", "Garlic", "Ginger", "Potato",
  "Carrot", "Bell Pepper", "Spinach", "Broccoli",
  "Chili", "Coriander", "Turmeric",
];

const proteins = [
  "Chicken", "Mutton", "Fish", "Prawns", "Paneer",
  "Tofu", "Lentils (Dal)", "Chickpeas", "Kidney Beans", "Egg",
];

const CreativeCookingPage = () => {
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [ideas, setIdeas] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // ✅ Handle ingredient selection
  const handleIngredientChange = (ingredient) => {
    setSelectedIngredients((prev) =>
      prev.includes(ingredient)
        ? prev.filter((item) => item !== ingredient)
        : [...prev, ingredient]
    );
  };

  // ✅ Generate ideas from backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (selectedIngredients.length < 2) {
      setError("Please select at least two ingredients.");
      return;
    }
    setIsLoading(true);
    setError("");
    setIdeas([]);

    try {
      const { data } = await generateIdeas(selectedIngredients);
      setIdeas(data.ideas);
    } catch (err) {
      setError("Sorry, we couldn't generate ideas. Please try again.");
      console.error(err);
    }
    setIsLoading(false);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-teal-500">
          Creative Cooking Assistant
        </h1>
        <p className="text-lg text-gray-500 mt-4 max-w-2xl mx-auto">
          Select ingredients and discover creative Indian dish ideas instantly!
        </p>
      </div>

      {/* Ingredient Form */}
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Vegetables & Spices */}
          <div>
            <h2 className="text-2xl font-bold text-gray-700 mb-4 border-b pb-2">
              Vegetables & Spices
            </h2>
            <div className="space-y-3">
              {vegetablesAndSpices.map((item) => (
                <label key={item} className="flex items-center text-lg text-gray-600 cursor-pointer">
                  <input
                    type="checkbox"
                    onChange={() => handleIngredientChange(item)}
                    className="h-5 w-5 rounded border-gray-300 text-teal-600 focus:ring-teal-500 mr-3"
                  />
                  {item}
                </label>
              ))}
            </div>
          </div>

          {/* Proteins & Legumes */}
          <div>
            <h2 className="text-2xl font-bold text-gray-700 mb-4 border-b pb-2">
              Proteins & Legumes
            </h2>
            <div className="space-y-3">
              {proteins.map((item) => (
                <label key={item} className="flex items-center text-lg text-gray-600 cursor-pointer">
                  <input
                    type="checkbox"
                    onChange={() => handleIngredientChange(item)}
                    className="h-5 w-5 rounded border-gray-300 text-teal-600 focus:ring-teal-500 mr-3"
                  />
                  {item}
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Generate Button */}
        <div className="text-center mt-10">
          <button
            type="submit"
            disabled={isLoading}
            className="bg-teal-500 text-white font-bold py-3 px-12 rounded-full hover:bg-teal-600 transition duration-300 text-lg disabled:bg-gray-400"
          >
            {isLoading ? "Generating..." : "Generate Ideas"}
          </button>
        </div>
      </form>

      {/* Error */}
      {error && (
        <p className="text-center text-red-500 bg-red-100 p-4 rounded-lg mt-6">
          {error}
        </p>
      )}

      {/* Ideas Section */}
      {ideas.length > 0 && (
        <div className="text-center mt-12">
          <h2 className="text-3xl font-bold text-teal-500 mb-6">
            Indian Dish Ideas for You 🍛
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {ideas.map((idea, index) => (
              <div
                key={index}
                className="bg-yellow-100 text-yellow-800 text-lg font-semibold px-6 py-3 rounded-full shadow hover:bg-yellow-200 transition cursor-default"
              >
                {idea}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CreativeCookingPage;
