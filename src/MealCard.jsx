// Style
import "./index.css";

// React
import { useNavigate } from "react-router";

function MealCard({ data }) {
  const navigate = useNavigate();
  const mealID = data.idMeal;
  const mealName = data.strMeal;
  const MealDetails = () => {
    navigate(`/${mealName}/${mealID}`, { state: { mealID } });
  };
  const addToFav =()=>{
    localStorage.setItem(`favMeals${mealID}`, JSON.stringify(data));
  }
  console.log("From Meal Card")
  return (
    <>
      <div>
        <div className="card">
          <img src={data.strMealThumb} alt={data.strMeal} />
          <div className="card-body">
            <h5 className="card-title">{data.strMeal}</h5>
            <button onClick={MealDetails}>View Details</button>
            <button
              id="Click_fav"
              onClick={addToFav}
            >
              <i className="fa-solid fa-heart" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default MealCard;
