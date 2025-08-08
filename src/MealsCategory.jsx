// Style
import "./index.css";

// React
import { useEffect, useState } from "react";

// Components
import MealCard from "./MealCard";

function MealCategory({ category }) {
  const [meals, setMeals] = useState([]);
  // Get recipes by selected category
  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
      .then((response) => response.json())
      .then((data) => setMeals(data.meals || []));
  }, [category]);

  return (
    <>
      <div id="recipesContainer">
        {meals.map((meal) => {
          return <MealCard data={meal} category={category} key={meal.idMeal} />;
        })}
      </div>
    </>
  );
}

export default MealCategory;
