// Style
import "./index.css";

// React
import { createBrowserRouter, RouterProvider } from "react-router";
import { createRoot } from "react-dom/client";

// Components
import App from "./App.jsx";
import MealsCategory from "./MealsCategory.jsx";
import MealDetails from "./MealDetails.jsx";


const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children:[
      {
        path:"/category/:category",
        Component:MealsCategory,
      },
     
    ]
  },
   {
        path:"/:mealName/:mealID", 
        Component:MealDetails,
      }
]);

createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);
