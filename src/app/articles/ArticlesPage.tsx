import { useEffect } from 'react';
import { setPageSEO } from '../utils/seo';
import { ArticleCards } from './ArticleCards';
import { ARTICLES, INDEXABLE } from './data';
import meta from './meta.json';
import './articles.css';

export function ArticlesPage() {
  useEffect(() => {
    setPageSEO({ ...meta.hub, canonical: 'https://www.k8now.com/articles', robots: INDEXABLE ? 'index, follow' : 'noindex, nofollow' });
  }, []);

  return (
    <div id="top" className="lp2">
      <section className="lp2-section">
        <div className="lp2-wrap">
          <h1 className="art-hub-title">{meta.hub.heading}</h1>
          <ArticleCards items={ARTICLES} />
        </div>
      </section>
    </div>
  );
}
