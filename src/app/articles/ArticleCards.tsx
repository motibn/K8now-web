import { articlePath, type Article } from './data';

export const ArticleCards = ({ items }: { items: Article[] }) => (
  <div className="lp2-cards">
    {items.map((a) => (
      <article key={a.slug} className="lp2-card art-card">
        <img src={a.image} alt="" loading="lazy" />
        <div>
          <h3><a href={articlePath(a.slug)}>{a.title}</a></h3>
          <p>{a.lead}</p>
        </div>
      </article>
    ))}
  </div>
);
