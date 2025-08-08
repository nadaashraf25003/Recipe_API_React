// style
import "./index.css";

// React
import { useState, useEffect } from "react";
import { Link, useLocation, useParams } from "react-router";

function MealDetails() {
  const [mealDetail, setMealDetail] = useState(null);

  const location = useLocation();
  const { mealID: mealIDParam } = useParams();

  // use mealID from state if available, else from URL
  const mealID = location.state?.mealID || mealIDParam;
  console.log("object");
  useEffect(() => {
    if (!mealID) return; // prevent fetch without ID
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealID}`)
      .then((response) => response.json())
      .then((data) => {
        setMealDetail(data.meals[0]);
      });
  }, [mealID]);

  if (!mealDetail) return <h3>Loading...</h3>;

  const getIngredients = () => {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = mealDetail[`strIngredient${i}`];
      const measure = mealDetail[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        ingredients.push({ ingredient, measure });
      }
    }
    return ingredients;
  };

  const ingredientsList = getIngredients();

  return (
    <div id="recipeDetails">
      <div className="card">
        <div className="sec">
          <Link to="/">
            <button id="close_btn_details">
              <i className="fa-solid fa-circle-xmark" />
            </button>
          </Link>
          <img src={mealDetail.strMealThumb} alt={mealDetail.strMeal} />
          <div>
            <p>
              The Name of <span>{mealDetail.strMeal}</span>
            </p>
            <p>
              Area: <span>{mealDetail.strArea}</span>
            </p>
            <p>
              Category: <span>{mealDetail.strCategory}</span>
            </p>
            <button>
              <a href={mealDetail.strYoutube} target="_blank" rel="noreferrer">
                <i className="fa-brands fa-youtube" /> Watch on YouTube
              </a>
            </button>
            <button>
              <a href={mealDetail.strSource} target="_blank" rel="noreferrer">
                The Source
              </a>
            </button>
          </div>
        </div>

        <div className="sec">
          <div className="ingredients">
            <h3 className="sub-title">Ingredients: </h3>
            <ul className="ingredient-list">
              {ingredientsList.map((item, index) => (
                <li key={index}>
                  <span>{item.ingredient}:</span> <span>{item.measure}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="instruction">
            <h3 className="sub-title">Instructions:</h3>
            <p className="instructions">{mealDetail.strInstructions}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MealDetails;
