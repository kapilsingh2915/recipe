import styles from './CategoryFilter.module.css';

function CategoryFilter({ categories, selectedCategory, onCategoryChange }) {
  return (
    <div className={styles.filterContainer}>
      <div className={styles.filterWrapper}>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`${styles.filterButton} ${
              selectedCategory === category ? styles.active : ''
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}

export default CategoryFilter;
