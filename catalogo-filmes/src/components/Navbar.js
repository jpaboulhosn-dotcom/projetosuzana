
import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

function Navbar() {
  return (
    <nav className={styles.menu}>
      <h2>Catálogo de Suspense</h2>

      <div className={styles.links}>
        <Link to="/">Início</Link>
        <Link to="/filmes">Filmes</Link>
        <Link to="/sobre">Sobre</Link>
      </div>
    </nav>
  );
}

export default Navbar;
