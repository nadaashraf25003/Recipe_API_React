// Style
import "./index.css";

// React
import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router";

// Components
import MealsCategory from "./MealsCategory";
import MealName from "./MealName";
import MealCard from "./MealCard";

function App() {
  const [categories, setcategories] = useState([]);
  // List all meal categories
  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
      .then((response) => response.json())
      .then((data) => {
        setcategories(data.categories);
      });
  }, []);

  // -------------------------------------------------------------------------------

  // Search meal by name
  const [inputText, setInputText] = useState("");
  const [searcedCategory, setsearcedCategory] = useState("");

  function searcedCategorySubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const value = formData.get("searcedCategory");
    setsearcedCategory(value);
    navigate(`/category/${value}`, { state: { value } });
    setInputText("");
  }
  // -------------------------------------------------------------------------------

  const [selectedCategory, setSelectedCategory] = useState("");
  const navigate = useNavigate();
  // Handle category selection
  const handleCategoryChange = (e) => {
    const categ = e.target.value;
    setSelectedCategory(e.target.value);
    setsearcedCategory(""); // Clear search when selecting category~<
    setShowFavOnly(false);
    navigate(`/category/${categ}`, { state: { categ } });
  };

  // -------------------------------------------------------------------------------
  // Show All Favorite Meals
  const [favMeals, setFavMeals] = useState([]); // store favorites
  const [favMealsconut, setfavMealsconut] = useState([]); // store favorites
  const [showFavOnly, setShowFavOnly] = useState(false);
  const GetFav = () => {
    let meals = [];

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.startsWith("favMeals")) {
        meals.push(JSON.parse(localStorage.getItem(key)));
      }
    }
    navigate("/");
    setFavMeals(meals);
    setShowFavOnly(true);
  };

  useEffect(() => {
    let count = 0;

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.startsWith("favMeals")) {
        count++;
      }
    }
    setfavMealsconut(count);
  });
  // return(
  //   favMeals.map((meal) => (
  //     console.log("Meal", meal),
  //     <MealCard data={meal} key={meal.idMeal} />
  //   ))
  //  )
  return (
    <>
      <div>
        <header>
          <div className="title">
            <h1>
              <i
                className="fas fa-utensils"
                style={{ color: "var(--second)" }}
              />{" "}
              Recipes <span className="api">API</span>
            </h1>
            <button onClick={GetFav}>
              Favorites
              <i className="fa-solid fa-heart" />
              <span id="fav_btn-count">{favMealsconut}</span>
            </button>

            <button id="Fav_btn" onclick="addToFavoritePage()">
              <i className="fa-solid fa-heart" />
            </button>
          </div>
          <form onSubmit={searcedCategorySubmit}>
            <div className="controls">
              <div className="form-group">
                <i className="fas fa-list" />
                <select
                  id="select_category"
                  onChange={handleCategoryChange}
                  value={selectedCategory}
                >
                  <option value="">Select a category</option>
                  {categories.map((category) => {
                    return (
                      <option
                        name="selectedcategory"
                        key={category.idCategory}
                        value={category.strCategory}
                      >
                        {category.strCategory}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="search-container">
                <input
                  name="searcedCategory"
                  type="text"
                  id="searchName"
                  placeholder="Search for a recipe..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                />
                <button type="submit" id="searchBtn">
                  Search
                </button>
              </div>
            </div>
          </form>
        </header>
        <main>
          {showFavOnly ? (
            <div className="title">
              <h2 className="section-title">Favorite Meals</h2>
              <span>
                There {favMealsconut === 1 ? "is" : "are"} about{" "}
                <span id="mealsCount">{favMealsconut} </span>
                Meal{favMealsconut !== 1 ? "s" : ""}
              </span>
            </div>
          ) : (
            <div className="title">
              {searcedCategory ? (
                <h2 className="section-title">{searcedCategory}</h2>
              ) : selectedCategory ? (
                <h2 className="section-title">{selectedCategory}</h2>
              ) : (
                <h2 className="section-title">Discover Delicious Recipes</h2>
              )}

              {/* <span>
              There is about <span id="mealsCount">0</span> Meals
            </span> */}
              {/* <span>
                There {searcedCategory.length === 1 ? "is" : "are"} about{" "}
                <span id="mealsCount">{searcedCategory.length} </span>
                Meal{searcedCategory.length !== 1 ? "s" : ""}
              </span> */}
            </div>
          )}

          <div id="recipesContainer">
            {showFavOnly ? (
              favMeals.length > 0 ? (
                favMeals.map((meal) => (
                  <MealCard data={meal} key={meal.idMeal} />
                ))
              ) : (
                <p style={{ color: "var(--second)" }}>No favorites yet</p>
              )
            ) : searcedCategory ? (
              <MealName searchText={searcedCategory} />
            ) : selectedCategory ? (
              <MealsCategory category={selectedCategory} />
            ) : (
              <h3 style={{ color: "var(--second)" }}>
                Search about your Favorite Recipe
              </h3>
            )}
          </div>

          {/* <MealCategory/> */}
        </main>
        <footer>
          <h1>
            Recipes <span className="api">API</span>
          </h1>
          <p>Discover thousands of delicious recipes from around the world</p>
          <ul>
            <li>
              <a href="https://www.linkedin.com/in/nada-ashraf-386223287/">
                <i className="fa-brands fa-linkedin" />
              </a>
            </li>
            <li>
              <a href="https://github.com/nadaashraf25003">
                <i className="fa-brands fa-square-github" />
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/nada_ashraf252003/?__pwa=1">
                <i className="fa-brands fa-square-instagram" />
              </a>
            </li>
          </ul>
          <p>
            Nada Ashraf <span className="api">2025</span>{" "}
          </p>
        </footer>
      </div>
      <Outlet />
    </>
  );
}

export default App;
