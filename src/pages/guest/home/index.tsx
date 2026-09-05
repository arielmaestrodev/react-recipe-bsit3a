import { useEffect, useState } from "react";
import api from "@/lib/axios";

export default function HomePage() {
  const [ recipes, setRecipes ] = useState([]);

  // Handle Getting All Recipes
  useEffect(() => {
    const getAllRecipes = async () => {
      const response = await api.get("/recipes");
      setRecipes(response.data.recipes);
      console.log(response.data.recipes);
    }

    getAllRecipes();
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-xl font-medium mb-6">Recipes List</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="border border-gray-200 rounded-md overflow-hidden">
          <div className="aspect-[4/3] bg-gray-100">
            {/* Image Here Later */}
          </div>

          <div className="space-y-3 p-4">
            <h2 className="font-medium">Dish Name</h2>

            {/* Dish Details */}
            <div className="space-y-1 text-gray-600 text-sm">
              <p>Cuisine: Test</p>
              <p>Meal Type: Lunch</p>
              <p>Difficulty: Easy</p>
              <p>Cook Time (minutes): 15 mins</p>
            </div>

            {/* Dish Tags */}
            <div className="flex flex-wrap gap-1.5 mb-5">
              <span className="bg-gray-200 rounded px-2 py-0.5 text-sm text-gray-600">Pizza</span>
              <span className="bg-gray-200 rounded px-2 py-0.5 text-sm text-gray-600">Pizza</span>
              <span className="bg-gray-200 rounded px-2 py-0.5 text-sm text-gray-600">Pizza</span>
            </div>

            {/* Action Buttons */}
            <div className="grid lg:grid-cols-2 gap-1.5">
              <button className="bg-gray-700 hover:bg-gray-800 text-white px-3 py-2 rounded-md transition-all cursor-pointer">View</button>
              <button className="bg-red-700 hover:bg-red-800 text-white px-3 py-2 rounded-md transition-all cursor-pointer">Delete</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}