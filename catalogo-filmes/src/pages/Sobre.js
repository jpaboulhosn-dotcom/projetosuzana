
import styles from './Sobre.module.css';

function Sobre() {
  return (
    <main className={styles.sobre}>
      <h1>Sobre o site</h1>

      <p>
        Este site foi criado para apresentar alguns filmes
        de suspense e mistério.
      </p>

      <p>
        Escolhi esse tema porque gosto de filmes que possuem
        histórias envolventes e finais surpreendentes.
      </p>

      <p>
        O projeto foi desenvolvido utilizando React para
        a disciplina de Laboratório de Desenvolvimento Web.
      </p>

      <h2>Tecnologias utilizadas</h2>

      <ul>
        <li>React</li>
        <li>JavaScript</li>
        <li>React Router</li>
        <li>CSS Modules</li>
      </ul>
    </main>
  );
}

export default Sobre;
