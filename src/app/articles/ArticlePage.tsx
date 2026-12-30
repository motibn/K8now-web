import { useEffect } from 'react';
import { ContactForm } from '../components/ContactForm';
import { Meetups } from '../lp2/Meetups';
import { TaxCalculator } from '../lp2/TaxCalculator';
import { setPageSEO } from '../utils/seo';
import { ArticleCards } from './ArticleCards';
import { ARTICLES, INDEXABLE, articlePath, type Article, type Block } from './data';
import './articles.css';

const FormJump = () => (
  <div className="art-jump">
    <a className="lp2-btn lp2-btn-primary" href="#contact">השארת פרטים</a>
  </div>
);

const renderBlock = (b: Block, i: number) => {
  switch (b.type) {
    case 'p': return <p key={i}>{b.text}</p>;
    case 'h2': return <h2 key={i}>{b.text}</h2>;
    case 'ul': return <ul key={i}>{b.items.map((t) => <li key={t}>{t}</li>)}</ul>;
    case 'calc': return <div key={i} className="art-calc lp2-dark"><TaxCalculator /></div>;
    // טופס אוריגמי יכול להופיע פעם אחת בעמוד: באמצע הכתבה כפתור שמוביל אליו
    case 'form': return <FormJump key={i} />;
  }
};

export function ArticlePage({ article }: { article: Article }) {
  useEffect(() => {
    setPageSEO({
      title: `${article.title} | הבחירה הצפונית`,
      description: article.lead,
      canonical: `https://www.k8now.com${articlePath(article.slug)}`,
      robots: INDEXABLE ? 'index, follow' : 'noindex, nofollow',
    });
    const w = window as unknown as { dataLayer?: object[] };
    (w.dataLayer ??= []).push({ event: 'article_view', article: article.slug });
  }, [article]);

  return (
    <div id="top" className="lp2">
      <article>
        <header className="art-head">
          <h1>{article.title}</h1>
          <p className="art-lead">{article.lead}</p>
          <img src={article.image} alt={article.alt} width={900} height={515} fetchPriority="high" />
        </header>
        <div className="art-body">{article.blocks.map(renderBlock)}</div>
      </article>

      <ContactForm
        thankYouPath={`/lp2/thank-you/?article=${article.slug}`}
        headline={article.form.headline}
        subheadline={article.form.text}
      />

      <Meetups />

      <section className="lp2-section">
        <div className="lp2-wrap">
          <h2>עוד כתבות</h2>
          <ArticleCards items={ARTICLES.filter((a) => a.slug !== article.slug)} />
        </div>
      </section>
    </div>
  );
}
