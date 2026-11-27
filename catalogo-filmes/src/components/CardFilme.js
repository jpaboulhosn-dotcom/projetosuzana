
import styles from './CardFilme.module.css';

function CardFilme({ titulo, ano, genero, diretor, descricao, imagem }) {
  return (
    <div className={styles.card}>
      <img src={imagem} alt={titulo} />

      <h2>{titulo}</h2>

      <p>Ano: {ano}</p>
      <p>Gênero: {genero}</p>
      <p>Diretor: {diretor}</p>
      <p>{descricao}</p>
    </div>
  );
}

export default CardFilme;
