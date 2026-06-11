import RecipeCard from "../components/RecipeCard";
import recipes from "../data/recipes";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      <div className="home-header">
        <h1 className="home-title">Resep Masakan</h1>
        <p className="home-sub">Temukan dan simpan resep favoritmu</p>
      </div>
      <div className="home-grid">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
}

export default Home;