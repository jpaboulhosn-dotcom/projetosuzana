
import { Link } from 'react-router-dom';
import styles from './Home.module.css';

function Home() {
  return (
    <main className={styles.home}>
      <h1>Bem-vindo ao Catálogo de Suspense</h1>

      <p>
        Aqui você encontra indicações de filmes de suspense
        e mistério com histórias surpreendentes.
      </p>

      <p>
        Conheça três filmes que se destacam pelos seus
        mistérios e reviravoltas.
      </p>

      <Link to="/filmes" className={styles.botao}>
        Ver filmes
      </Link>
    </main>
  );
}

export default Home;
