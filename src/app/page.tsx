import React from "react";
import styles from './page.module.css'
const HomePage = () => {
  return (
    <main className={styles.header}>
      <div className={styles.hero}>
        <h1>Welcome to Bulawayo Polytechnic Virtual Campus!</h1>
        <p>Discover, explore, and interact with our dynamic digital learning space</p>
        {/* then have an image or icon exploring and cta to explore  */}
      </div>
    </main>
  );
};

export default HomePage;
