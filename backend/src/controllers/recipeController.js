const { GoogleGenerativeAI } = require("@google/generative-ai");


// const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.generateRecipe = async (req, res) => {
  try {
    const { recipeName, diet, mealTime, spice, servings } = req.body;

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `
      You are an expert Indian chef. Generate a simple Indian recipe.
      ${
        recipeName
          ? `Recipe name: "${recipeName}".`
          : `Create one creative Indian dish for ${mealTime || "any meal"}.`
      }
      - Keep it authentic Indian.
      - Write very short cooking instructions (max 4–5 steps).
      - Response must be a valid JSON in this exact format:

      {
        "title": "Dish Name",
        "description": "Short description of the dish",
        "ingredients": ["ingredient 1", "ingredient 2", ...],
        "instructions": ["short step 1", "short step 2", "short step 3"]
      }
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    const match = text.match(/{[\s\S]*}/);
    if (!match) throw new Error("No valid JSON found.");

    const recipe = JSON.parse(match[0]);
    res.json(recipe);
  } catch (err) {
    console.error("Error generating short recipe:", err);
    res.status(500).json({ message: "Failed to generate short Indian recipe." });
  }
};


exports.generateCookingIdeas = async (req, res) => {
  const { ingredients } = req.body;

  if (!ingredients || ingredients.length === 0) {
    return res.status(400).json({ message: "Please select at least one ingredient." });
  }

  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `
  You are an expert Indian chef.
  Based on the following ingredients: ${ingredients.join(", ")}.

  Generate 6 to 8 creative **Indian dish names** that can be made with these ingredients.
  
  Examples: "Paneer Butter Masala", "Aloo Gobi Fry", "Chicken Tikka Masala", "Dal Tadka", "Veg Biryani".

  Rules:
  - Only return dish names (no explanations or numbering).
  - Separate each dish name with a comma.
  - Focus only on Indian-style dishes (North, South, East, or West Indian).
  - Avoid repeating ingredients in every dish.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const ideasText = response.text();

    // Convert Gemini text output into an array
    const ideasArray = ideasText
      .split(",")
      .map((idea) => idea.trim())
      .filter((idea) => idea.length > 0);

    res.json({ ideas: ideasArray });
  } catch (error) {
    console.error("Error generating Indian dish ideas:", error);
    res.status(500).json({ message: "Failed to generate Indian dish ideas." });
  }
};



function fileToGenerativePart(buffer, mimeType) {
  return {
    inlineData: {
      data: buffer.toString("base64"),
      mimeType
    },
  };
}

exports.analyzeImageForDishes = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No image file uploaded." });
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gem ini-2.5-flash"});
    const imagePart = fileToGenerativePart(req.file.buffer, req.file.mimetype);

    const prompt = `
      Analyze the ingredients in this image. Based ONLY on the visible food items, what are 3 to 5 types of dishes that could be made?
      
      Your response should ONLY be a comma-separated list of these ideas.
      For example: Stir-fry, Curry, Salad, Soup, Tacos
    `;

    const result = await model.generateContent([prompt, imagePart]);
    const response = await result.response;
    const ideasText = response.text();
    
    const ideasArray = ideasText.split(',').map(idea => idea.trim());

    res.json({ ideas: ideasArray });
  } catch (error) {
    console.error("Error analyzing image with Gemini:", error);
    res.status(500).json({ message: "Failed to analyze the image." });
  }
};
