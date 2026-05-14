import { Header } from './components/Header';
import { PostCard } from './components/PostCard';
import { posts } from './data/posts';

export function App() {
  return (
    <>
      <Header />

      <main>
        <section id="analise" className="panel">
          <h2>Resumo da otimização</h2>
          <div className="metrics">
            <div>
              <strong>Antes</strong>
              <p>Imagens pesadas, CSS sem organização e carregamento menos eficiente.</p>
            </div>
            <div>
              <strong>Depois</strong>
              <p>Imagens WebP, lazy loading, build minificado e código limpo.</p>
            </div>
            <div>
              <strong>Ferramenta</strong>
              <p>Chrome DevTools usando Lighthouse e aba Performance.</p>
            </div>
          </div>
        </section>

        <section id="posts" className="content">
          <div className="sectionTitle">
            <span>Conteúdos</span>
            <h2>Boas práticas aplicadas</h2>
          </div>

          <div className="grid">
            {posts.map((post, index) => (
              <PostCard key={post.id} post={post} priority={index === 0} />
            ))}
          </div>
        </section>
      </main>

      <footer>
        <p>Projeto desenvolvido para atividade de Performance Web.</p>
      </footer>
    </>
  );
}
