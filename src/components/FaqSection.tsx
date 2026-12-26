import { useState } from 'react';
import { Plus } from 'lucide-react';
import { faqs } from '../data/portfolio';
import { scrollToId } from '../lib/router';

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="faq" aria-labelledby="faq-title">
      <div className="faq-in">
        <div className="faq-head">
          <p className="eyebrow">Good to know</p>
          <h2 id="faq-title">
            Questions, <span>answered.</span>
          </h2>
          <p>
            Still wondering something?{' '}
            <button type="button" className="faq-inline-link" onClick={() => scrollToId('contact')}>
              Ask me anything
            </button>
            .
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((item, index) => {
            const isOpen = open === index;
            const buttonId = `faq-button-${index}`;
            const panelId = `faq-panel-${index}`;
            return (
              <div key={item.question} className={`faq-item ${isOpen ? 'open' : ''}`.trim()}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    className="faq-question"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen((prev) => (prev === index ? null : index))}
                  >
                    <span>{item.question}</span>
                    <span className="faq-plus" aria-hidden="true">
                      <Plus size={20} strokeWidth={2.2} />
                    </span>
                  </button>
                </h3>
                <div id={panelId} className="faq-answer" role="region" aria-labelledby={buttonId}>
                  <div>
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
