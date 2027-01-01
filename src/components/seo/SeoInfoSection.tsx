import Link from 'next/link';

import type { FaqItem } from '../../lib/seo';
import '../../styles/seo-hub.css';

export type SeoInfoBlock = {
  title: string;
  body: string;
  href?: string;
  cta?: string;
};

export type SeoQuickLink = {
  label: string;
  href: string;
};

export default function SeoInfoSection({
  heading,
  lead,
  blocks = [],
  faqs = [],
  links = [],
}: {
  heading: string;
  lead?: string;
  blocks?: SeoInfoBlock[];
  faqs?: FaqItem[];
  links?: SeoQuickLink[];
}) {
  return (
    <section className="seo-section" aria-label={heading}>
      <div className="seo-card">
        <div className="seo-card-head">
          <h2>{heading}</h2>
        </div>
        {lead && <p className="seo-card-lead">{lead}</p>}

        {blocks.length > 0 && (
          <div className="seo-feature-grid">
            {blocks.map((block) => (
              <article key={block.title} className="seo-feature-item">
                <h3>{block.title}</h3>
                <p>{block.body}</p>
                {block.href && (
                  <Link href={block.href} className="seo-course-cta">
                    {block.cta ?? 'Khám phá ngay'} →
                  </Link>
                )}
              </article>
            ))}
          </div>
        )}

        {faqs.length > 0 && (
          <>
            <h3>Câu hỏi thường gặp</h3>
            <div className="seo-faq-list">
              {faqs.map((item) => (
                <details key={item.question} className="seo-faq-item">
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </>
        )}

        {links.length > 0 && (
          <nav className="seo-link-pills" aria-label="Liên kết học tập liên quan">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="seo-link-pill">
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </section>
  );
}
