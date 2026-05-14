import type { Post } from '../data/posts';

type Props = {
  post: Post;
  priority?: boolean;
};

export function PostCard({ post, priority = false }: Props) {
  return (
    <article className="card">
      <img
        src={post.imagem}
        alt={`Imagem do conteúdo: ${post.titulo}`}
        width="640"
        height="400"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
      />
      <div className="cardBody">
        <span>{post.categoria}</span>
        <h2>{post.titulo}</h2>
        <p>{post.resumo}</p>
      </div>
    </article>
  );
}
