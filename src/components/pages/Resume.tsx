import ReactMarkdown from 'react-markdown';
import { getMarkdownContent, getPageConfig } from '@/lib/content';
import type { CardPageConfig, TextPageConfig } from '@/types/page';
import styles from './Resume.module.css';

export default function Resume() {
  const cv = getPageConfig<TextPageConfig>('cv');
  const sections = getMarkdownContent(cv?.source ?? 'cv.md').trim().split(/^## /m).filter(Boolean).map(block => {
    const [title, ...lines] = block.split('\n');
    return { title: title.trim(), id: title.trim().toLowerCase(), body: lines.join('\n').trim() };
  });
  const cards = ['awards'].map(id => ({
    id, ...getPageConfig<CardPageConfig>(id),
  }));
  return (
    <article className={styles.page}>
      <aside>
        <h1>{cv?.title}</h1>
        <nav aria-label="On this page">
          {[...sections, ...cards].map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
        </nav>
      </aside>
      <div>
        {sections.map(({ id, title, body }) => (
          <section key={id} id={id}>
            <h2>{title}</h2>
            {body.split(/\n\s*\n/).map(entry => {
              const row = entry.match(/^\*\*(.+?)\*\*, (.+?), \*([^*]+)\*([\s\S]*)$/);
              if (!row) return <ReactMarkdown key={entry}>{entry}</ReactMarkdown>;
              const [, name, detail, dates, extra] = row;
              return (
                <div className={styles.row} key={entry}>
                  <span>{dates.replace(' - ', ' – ')}</span>
                  <div><strong>{name}</strong><p>{detail}</p><ReactMarkdown>{extra}</ReactMarkdown></div>
                </div>
              );
            })}
          </section>
        ))}
        {cards.map(({ id, title, items }) => (
          <section key={id} id={id}>
            <h2>{title}</h2>
            {items?.map(item => (
              <div key={item.title} className={styles.award}>
                {item.date && <span>{item.date.replace(' - ', '–')}</span>}
                <strong>{item.title}</strong>
              </div>
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}
