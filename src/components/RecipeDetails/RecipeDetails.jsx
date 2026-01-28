import styles from './RecipeDetails.module.css';

function RecipeDetails({ recipe, onClose }) {
  if (!recipe) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>×</button>
        
        <div className={styles.imageSection}>
          <img src={recipe.image} alt={recipe.title} className={styles.image} />
        </div>
        
        <div className={styles.content}>
          <div className={styles.header}>
            <h1 className={styles.title}>{recipe.title}</h1>
            <span className={styles.category}>{recipe.category}</span>
          </div>
          
          <p className={styles.description}>{recipe.description}</p>
          
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Prep Time</span>
              <span className={styles.infoValue}>{recipe.prepTime}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Cook Time</span>
              <span className={styles.infoValue}>{recipe.cookTime}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Servings</span>
              <span className={styles.infoValue}>{recipe.servings}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Difficulty</span>
              <span className={styles.infoValue}>{recipe.difficulty}</span>
            </div>
          </div>
          
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Ingredients</h2>
            <ul className={styles.ingredientList}>
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index} className={styles.ingredientItem}>
                  {ingredient}
                </li>
              ))}
            </ul>
          </div>
          
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Instructions</h2>
            <ol className={styles.instructionList}>
              {recipe.instructions.map((instruction, index) => (
                <li key={index} className={styles.instructionItem}>
                  {instruction}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecipeDetails;
