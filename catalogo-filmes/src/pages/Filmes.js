
import CardFilme from '../components/CardFilme';
import styles from './Filmes.module.css';

import ilha from '../imagens/ilha.jpg';
import seven from '../imagens/seven.jpg';
import sexto from '../imagens/sexto.jpg';

function Filmes() {
  return (
    <main className={styles.pagina}>
      <h1>Catálogo de Filmes</h1>

      <p>Confira algumas indicações de filmes de suspense.</p>

      <div className={styles.catalogo}>
        <CardFilme
          titulo="Ilha do Medo"
          ano="2010"
          genero="Suspense psicológico"
          diretor="Martin Scorsese"
          descricao="Um investigador visita um hospital psiquiátrico em uma ilha para investigar o desaparecimento de uma paciente."
          imagem={ilha}
        />

        <CardFilme
          titulo="Seven"
          ano="1995"
          genero="Suspense policial"
          diretor="David Fincher"
          descricao="Dois detetives investigam uma série de crimes relacionados aos sete pecados capitais."
          imagem={seven}
        />

        <CardFilme
          titulo="O Sexto Sentido"
          ano="1999"
          genero="Suspense sobrenatural"
          diretor="M. Night Shyamalan"
          descricao="Um psicólogo infantil tenta ajudar um garoto que afirma conseguir ver pessoas mortas."
          imagem={sexto}
        />
      </div>
    </main>
  );
}

export default Filmes;
