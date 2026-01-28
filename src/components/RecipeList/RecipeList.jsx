import styles from './RecipeList.module.css';
import RecipeCard from '../RecipeCard/RecipeCard';

function RecipeList({ recipes, onRecipeClick }) {
  if (recipes.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p className={styles.emptyText}>No recipes found. Try a different search!</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            onClick={onRecipeClick}
          />
        ))}
      </div>
    </div>
  );
}

export default RecipeList;
