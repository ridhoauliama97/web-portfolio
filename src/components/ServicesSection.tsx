import { Code2, Gauge, Sparkles } from 'lucide-react';
import { services } from '../data/portfolio';
import type { ServiceIcon } from '../data/portfolio';
import type { InquiryRequest } from '../lib/inquiry';

interface ServicesSectionProps {
  onInquiry: (draft: InquiryRequest) => void;
}

const serviceIcons: Record<ServiceIcon, typeof Code2> = {
  code: Code2,
  spark: Sparkles,
  gauge: Gauge,
};

const serviceBriefs: Record<string, string> = {
  fullstack: 'Hi Ridho — I’d like to discuss a full-stack web project. Here’s what I have in mind:\n\n',
  ai: 'Hi Ridho — I’d like to explore AI integration or automation for my product. Here’s what I have in mind:\n\n',
  polish: 'Hi Ridho — I’d like help with UI, performance and deployment for my web app. Here’s what I have in mind:\n\n',
};

export function ServicesSection({ onInquiry }: ServicesSectionProps) {
  return (
    <section id="services" className="services" aria-labelledby="services-title">
      <div className="services-in">
        <p className="eyebrow">Services</p>
        <h2 id="services-title">
          How I can help you <span>build and ship.</span>
        </h2>
        <p className="services-sub">
          Three ways I work with teams and founders — from the first commit to launch day. Pick what fits, or bring me
          the problem and we’ll shape the scope together.
        </p>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = serviceIcons[service.icon];
            return (
              <article key={service.id} className={`service-card ${service.featured ? 'featured' : ''}`.trim()}>
                {service.badge && <span className="service-badge">{service.badge}</span>}

                <div className="service-top">
                  <span className={`service-icon service-icon-${service.icon}`} aria-hidden="true">
                    <Icon size={24} strokeWidth={2.2} />
                  </span>
                  <span className="service-kicker">{service.kicker}</span>
                </div>

                <h3 className="service-name">{service.name}</h3>
                <p className="service-desc">{service.description}</p>

                <ul className="service-features">
                  {service.features.map((feature) => (
                    <li key={feature}>
                      <span className="service-check" aria-hidden="true">
                        ✓
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="service-cta"
                  onClick={() =>
                    onInquiry({
                      projectType: service.inquiryType,
                      brief: serviceBriefs[service.id] ?? `Hi Ridho — I’d like to discuss ${service.name}.`,
                    })
                  }
                >
                  <span>{service.cta}</span>
                  <span className="service-arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              </article>
            );
          })}
        </div>

        <p className="services-foot">
          <span className="services-foot-icon" aria-hidden="true">
            <Sparkles size={18} />
          </span>
          Not sure which one fits? <b>Book a free intro call and we’ll figure it out together.</b>
        </p>
      </div>
    </section>
  );
}
