import { Check, Sparkles } from 'lucide-react';
import { packages } from '../data/portfolio';
import type { InquiryRequest } from '../lib/inquiry';
import { LogoMark } from './Logo';

interface PackagesSectionProps {
  onInquiry: (draft: InquiryRequest) => void;
}

const defaultBriefs: Record<string, string> = {
  'Intro call': 'Hi Ridho — I’d love to book a free intro call to talk through an idea.',
  'Launch sprint': 'Hi Ridho — I have a project in mind and I’m interested in a launch sprint.',
  'Product partner': 'Hi Ridho — I’d like to talk about an ongoing product partnership.',
};

export function PackagesSection({ onInquiry }: PackagesSectionProps) {
  return (
    <section id="packages" className="packages" aria-labelledby="packages-title">
      <div className="packages-in">
        <p className="eyebrow">Ways to work together</p>
        <h2 id="packages-title">
          Start small. <span>Scale when it matters.</span>
        </h2>
        <p className="packages-sub">
          Clear scopes, upfront pricing and a free intro call first. No retainers required, no surprise invoices.
        </p>

        <div className="package-grid">
          {packages.map((plan) => {
            const isDollar = plan.price.startsWith('$');
            return (
              <article key={plan.id} className={`package-card ${plan.featured ? 'featured' : ''}`.trim()}>
                {plan.badge && <span className="package-badge">{plan.badge}</span>}
                <h3 className="package-name">
                  <LogoMark size={20} />
                  <span>{plan.name}</span>
                </h3>

                <p className="package-price">
                  <span className="price-main">
                    {plan.pricePrefix && <small>{plan.pricePrefix}</small>}
                    {isDollar ? (
                      <>
                        <sup>$</sup>
                        <b>{plan.price.slice(1)}</b>
                      </>
                    ) : (
                      <b className="custom">{plan.price}</b>
                    )}
                  </span>
                  <span className="price-note">{plan.priceNote}</span>
                </p>

                <p className="package-desc">{plan.description}</p>

                <ul className="package-features">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Check size={15} strokeWidth={2.6} aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="package-cta"
                  onClick={() =>
                    onInquiry({
                      projectType: plan.inquiryType,
                      brief: defaultBriefs[plan.inquiryType] ?? '',
                    })
                  }
                >
                  <span>{plan.cta}</span>
                  <span className="pkg-arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              </article>
            );
          })}
        </div>

        <p className="packages-foot">
          <span className="pkg-foot-icon" aria-hidden="true">
            <Sparkles size={18} />
          </span>
          Every project starts with a free intro call. <b>No pressure, no jargon.</b>
        </p>
      </div>
    </section>
  );
}
