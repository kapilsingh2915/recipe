import styles from './RecipeCard.module.css';

function RecipeCard({ recipe, onClick }) {
  return (
    <div className={styles.card} onClick={() => onClick(recipe)}>
      <div className={styles.imageContainer}>
        <img src={recipe.image} alt={recipe.title} className={styles.image} />
        <span className={styles.category}>{recipe.category}</span>
        <span className={styles.difficulty}>{recipe.difficulty}</span>
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{recipe.title}</h3>
        <p className={styles.description}>{recipe.description}</p>
        <div className={styles.meta}>
          <span className={styles.metaItem}>⏱️ {recipe.prepTime}</span>
          <span className={styles.metaItem}>👥 {recipe.servings} servings</span>
        </div>
      </div>
    </div>
  );
}

export default RecipeCard;
