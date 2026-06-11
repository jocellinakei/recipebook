import { useParams, useNavigate } from "react-router-dom";
import recipes from "../data/recipes";
import { useFavorites } from "../context/FavoritesContext";
import "./RecipeDetail.css";

function RecipeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { favorites, addRecipe, removeRecipe } = useFavorites();

  const recipe = recipes.find((r) => r.id === parseInt(id));
  const isInFavorites = favorites.find((r) => r.id === recipe?.id);

  if (!recipe) return <p className="detail-notfound">Resep tidak ditemukan.</p>;

  return (
    <div className="detail">
      <button className="detail-back" onClick={() => navigate(-1)}>← Kembali</button>

      <div className="detail-hero">
        <img src={recipe.image} alt={recipe.title} className="detail-image" />
        <div className="detail-info">
          <span className="detail-category">{recipe.category}</span>
          <h1 className="detail-title">{recipe.title}</h1>
          <div className="detail-badges">
            <span className="badge">⏱ {recipe.duration}</span>
            <span className="badge">👨‍🍳 {recipe.difficulty}</span>
          </div>
          <p className="detail-desc">{recipe.description}</p>
          <button
            className={isInFavorites ? "btn-detail btn-detail-remove" : "btn-detail btn-detail-add"}
            onClick={() => isInFavorites ? removeRecipe(recipe.id) : addRecipe(recipe)}
          >
            {isInFavorites ? "✕ Hapus dari Favorit" : "♥ Simpan ke Favorit"}
          </button>
        </div>
      </div>

      <div className="detail-sections">
        <div className="detail-section">
          <h2 className="detail-section-title">Bahan-Bahan</h2>
          <ul className="detail-list">
            {recipe.ingredients.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="detail-section">
          <h2 className="detail-section-title">Cara Memasak</h2>
          <ol className="detail-list">
            {recipe.steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

export default RecipeDetail;