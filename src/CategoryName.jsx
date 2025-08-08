// Style
import "./index.css";

// React
import { useEffect, useState } from "react";

function CategoryName() {
  const [categories, setcategories] = useState([]);
  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
      .then((response) => response.json())
      .then((data) => {
        setcategories(data.categories);
      });
  }, []);
  return (
    <>
      {categories.map((category) => {
        return (
          <option key={category.idCategory} value="`${category.strCategory}`">
            {category.strCategory}
          </option>
        );
      })}
    </>
  );
}

export default CategoryName;
