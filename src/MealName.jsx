// Style
import "./index.css";

// React
import { useEffect, useState } from "react";

// Components
import MealCard from "./MealCard";

function MealName({ searchText }) {
  const [meals, setMeals] = useState([]);
  // Get Meal by searched Meal bu name

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchText}`)
      .then((response) => response.json())
      .then((data) => setMeals(data.meals || []));
  }, [searchText]);
  return (
    <>
      <div id="recipesContainer">
        {meals.map((category) => {
          return <MealCard data={category} />;
        })}
      </div>
    </>
  );
}

export default MealName;
