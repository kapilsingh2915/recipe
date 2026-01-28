import styles from './Header.module.css';

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <h1 className={styles.logo}>🍳 Recipe App</h1>
        <p className={styles.tagline}>Discover amazing recipes from around the world</p>
      </div>
    </header>
  );
}

export default Header;
