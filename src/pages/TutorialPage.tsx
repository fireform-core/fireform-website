import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const STEP_EXTRAS = [
  { to: '/download/#tutorial' },
  { to: '/products/template-studio/' },
  { to: '/products/voice-recognition/', image: 'describe' },
  { to: '/products/form-filling/', image: 'fill' },
  { to: '/products/form-filling/', image: 'review' },
];

interface Step {
  title: string;
  description: string;
}

export function TutorialPage() {
  const { t } = useTranslation();
  const steps = t('tutorial.steps', { returnObjects: true }) as Step[];

  return (
    <div className="document-page">
      <div className="wrap container-narrow">
      <div className="doc-page-header">
        <h1 className="doc-page-title">{t('tutorial.title')}</h1>
        <p className="doc-page-subtitle">{t('tutorial.lead')}</p>
      </div>
      {steps.map((step, index) => {
        const { to, image } = STEP_EXTRAS[index];
        return (
          <section className="doc-card" key={index}>
            <h2>{`${index + 1}. ${step.title}`}</h2>
            <p>{step.description}</p>
            {image && (
              <img
                src={`/assets/screenshots/${image}.png`}
                alt={step.title}
                loading="lazy"
                style={{ width: '100%', height: 'auto', marginBlock: '1rem' }}
              />
            )}
            <p>
              <Link to={to}>
                {t('tutorial.more')}: {step.title}
              </Link>
            </p>
          </section>
        );
      })}
    </div>
    </div>
  );
}
