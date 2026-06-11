import { useNavigate } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import "./RecipeCard.css";

function RecipeCard({ recipe }) {
  const navigate = useNavigate();
  const { favorites, addRecipe, removeRecipe } = useFavorites();
  const isInFavorites = favorites.find((r) => r.id === recipe.id);

  return (
    <div className="recipe-card">
      <img
        src={recipe.image}
        alt={recipe.title}
        className="recipe-card-image"
        onClick={() => navigate(`/recipe/${recipe.id}`)}
      />
      <div className="recipe-card-info">
        <div>
          <span className="recipe-card-category">{recipe.category}</span>
          <h3 className="recipe-card-title" onClick={() => navigate(`/recipe/${recipe.id}`)}>
            {recipe.title}
          </h3>
          <p className="recipe-card-meta">⏱ {recipe.duration} &nbsp;•&nbsp; 👨‍🍳 {recipe.difficulty}</p>
          <p className="recipe-card-desc">{recipe.description}</p>
        </div>
        <button
          className={isInFavorites ? "btn btn-remove" : "btn btn-add"}
          onClick={() => isInFavorites ? removeRecipe(recipe.id) : addRecipe(recipe)}
        >
          {isInFavorites ? "✕ Hapus" : "♥ Simpan"}
        </button>
      </div>
    </div>
  );
}

export default RecipeCard;