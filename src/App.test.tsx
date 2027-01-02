import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import './i18n';
import { AppRoutes } from './App';
import { ALL_ROUTES, getRouteMeta } from './data/routes';

function LocationProbe() {
  const { pathname, search, hash } = useLocation();
  return <div data-testid="location">{`${pathname}${search}${hash}`}</div>;
}

function renderAt(initialEntry: string) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <AppRoutes />
      <LocationProbe />
    </MemoryRouter>,
  );
}

describe('FireForm website smoke tests', () => {
  it('renders the home page hero, demo, and walkthrough controls', () => {
    renderAt('/');

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Report once/i);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/file everywhere\./i);
    expect(document.title).toBe(getRouteMeta('/')?.title);

    // Demo form switcher toggles ICS 201 -> ICS 209
    expect(screen.getByText('ICS 201')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Next form' }));
    expect(screen.getByText('ICS 209')).toBeInTheDocument();

    // Studio walkthrough step switching
    const fillStep = screen.getByRole('button', { name: /Fill the form/i });
    fireEvent.click(fillStep);
    expect(fillStep).toHaveAttribute('aria-pressed', 'true');
  });

  it('uses trailing slashes for internal links to download, dpg, privacy, and terms', () => {
    renderAt('/');

    expect(screen.getByRole('link', { name: 'Download' })).toHaveAttribute('href', '/download/');
    expect(screen.getByRole('link', { name: 'Download free' })).toHaveAttribute('href', '/download/');
    expect(screen.getByRole('link', { name: 'Choose your platform' })).toHaveAttribute(
      'href',
      '/download/',
    );
    expect(screen.getByRole('link', { name: 'Installation Tutorial' })).toHaveAttribute(
      'href',
      '/download/#tutorial',
    );
    const dpgLinks = screen.getAllByRole('link', { name: 'Digital Public Good' });
    expect(dpgLinks.length).toBeGreaterThanOrEqual(2);
    for (const link of dpgLinks) {
      expect(link).toHaveAttribute('href', '/dpg/');
    }
    expect(screen.getByRole('link', { name: 'Privacy' })).toHaveAttribute('href', '/privacy/');
    expect(screen.getByRole('link', { name: 'Terms' })).toHaveAttribute('href', '/terms/');
  });

  it('toggles navigation mega-menus and mobile menu', () => {
    renderAt('/');

    const productsBtn = screen.getByRole('button', { name: 'Products' });
    expect(productsBtn).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(productsBtn);
    expect(productsBtn).toHaveAttribute('aria-expanded', 'true');

    const menuBtn = screen.getByRole('button', { name: 'Navigation menu' });
    fireEvent.click(menuBtn);
    expect(menuBtn).toHaveAttribute('aria-expanded', 'true');

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(productsBtn).toHaveAttribute('aria-expanded', 'false');
    expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
  });

  it.each([
    ['/download', 'https://thefireform.org/download/'],
    ['/dpg', 'https://thefireform.org/dpg/'],
    ['/privacy', 'https://thefireform.org/privacy/'],
    ['/terms', 'https://thefireform.org/terms/'],
  ])('sets trailing-slash canonical and og:url for %s', (route, expectedUrl) => {
    renderAt(route);
    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute(
      'href',
      expectedUrl,
    );
    expect(document.head.querySelector('meta[property="og:url"]')).toHaveAttribute(
      'content',
      expectedUrl,
    );
  });

  it.each([
    ['/download/', 'Download FireForm', 'What you need'],
    ['/dpg/', 'Digital Public Good & SDG Relevance', 'Relevant Sustainable Development Goals'],
    ['/privacy/', 'Privacy Policy', '1. Local-First Architecture'],
    ['/terms/', 'Terms of Service', '1. Acceptance of Terms'],
    ['/about/', 'About FireForm', 'Everything behind FireForm.'],
    ['/about/contribute/', 'Build with the FireForm community.', 'Three ways to get started.'],
    ['/about/news/', 'Featured stories, quotes, and community updates.', 'Featured LinkedIn posts.'],
    ['/about/publications/', 'Publications & Articles', 'Paper highlights'],
    ['/about/team/', 'Who builds FireForm?', 'Project stewardship'],
    ['/products/', 'Every tool needed to turn field notes into signed reports.', 'Built for first responders and station administrators.'],
    ['/products/digital-signing/', 'Digital Certificate Signing', 'Zero password prompts stored in app config.'],
    ['/products/form-filling/', 'One narrative. Every form filled.', 'From plain narrative to structured PDF fields.'],
    ['/products/languages/', 'Multi-Language Support', 'Localized across UI, speech, and form output.'],
    ['/products/llm-providers/', 'LLM Providers & Models', 'Choose offline privacy or opt-in cloud scale.'],
    ['/products/periodic-reports/', 'Periodic Reports', 'Related FireForm modules'],
    ['/products/profile-context/', 'Officer Profile Context', 'Related FireForm modules'],
    ['/products/service-analyzer/', 'Service Status Analyzer', 'Diagnose port or model issues in seconds.'],
    ['/products/submissions-analytics/', 'Submissions & Analytics', 'Related FireForm modules'],
    ['/products/template-packs/', 'Template Packs (ZIP)', 'Configure once, deploy across every apparatus laptop.'],
    ['/products/template-studio/', 'Template Studio', 'Customize every agency PDF without writing code.'],
    ['/products/voice-recognition/', 'Voice-to-Text Recognition', 'Speak live or transcribe field recordings.'],
  ])('renders ported page %s without placeholder', (route, h1Text, sectionHeading) => {
    renderAt(route);
    const meta = getRouteMeta(route);
    expect(meta).not.toBeNull();
    expect(document.title).toBe(meta?.title);
    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute(
      'href',
      meta?.canonical,
    );
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(h1Text);
    expect(screen.getByRole('heading', { level: 2, name: sectionHeading })).toBeInTheDocument();
    expect(screen.queryByText(/Migration in progress/i)).toBeNull();
    expect(screen.queryByRole('link', { name: 'Back to home' })).toBeNull();
  });

  it('switches tabs on form-filling, languages, and periodic-reports pages', () => {
    const { unmount: unmountFill } = renderAt('/products/form-filling/');
    const step2Tab = screen.getByRole('tab', { name: '2. Run Filling' });
    fireEvent.click(step2Tab);
    expect(step2Tab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/Processing locally/i)).toBeVisible();
    unmountFill();

    const { unmount: unmountLang } = renderAt('/products/languages/');
    const caTab = screen.getByRole('tab', { name: 'Català' });
    fireEvent.click(caTab);
    expect(caTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('CA · Actiu')).toBeVisible();
    unmountLang();

    renderAt('/products/periodic-reports/');
    const jsonTab = screen.getByRole('tab', { name: 'JSON Data' });
    fireEvent.click(jsonTab);
    expect(jsonTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/"total_submissions": 42/)).toBeVisible();
  });

  it('renders trailing-slash internal links across ported pages', () => {
    const { unmount } = renderAt('/dpg/');
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute(
      'href',
      '/privacy/',
    );
    unmount();

    const { unmount: unmountTerms } = renderAt('/terms/');
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute(
      'href',
      '/privacy/',
    );
    unmountTerms();

    const { unmount: unmountAbout } = renderAt('/about/');
    expect(screen.getByRole('link', { name: 'Meet the Team' })).toHaveAttribute(
      'href',
      '/about/team/',
    );
    expect(screen.getByRole('link', { name: 'DPG' })).toHaveAttribute('href', '/dpg/');
    unmountAbout();

    renderAt('/about/team/');
    expect(screen.getByRole('link', { name: 'News & Press' })).toHaveAttribute(
      'href',
      '/about/news/',
    );
    expect(screen.getByRole('link', { name: 'How to Contribute' })).toHaveAttribute(
      'href',
      '/about/contribute/',
    );
    const dpgLinks = screen.getAllByRole('link', { name: 'Digital Public Good' });
    for (const link of dpgLinks) {
      expect(link).toHaveAttribute('href', '/dpg/');
    }
  });

  it('resolves /index.html to Home and preserves query and hash', () => {
    renderAt('/index.html?ref=legacy#how-it-works');
    expect(screen.getByTestId('location')).toHaveTextContent('/?ref=legacy#how-it-works');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Report once/i);
    expect(document.title).toBe(getRouteMeta('/')?.title);
  });

  it.each(ALL_ROUTES.filter((route) => route !== '/'))(
    'resolves %s/index.html to its route instead of 404',
    (route) => {
      renderAt(`${route}/index.html?src=static#top`);
      const meta = getRouteMeta(route);
      expect(screen.getByTestId('location')).toHaveTextContent(`${route}/?src=static#top`);
      expect(screen.queryByRole('heading', { level: 1, name: 'Page not found' })).toBeNull();
      expect(document.title).toBe(meta?.title);
      expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute(
        'href',
        meta?.canonical,
      );
    },
  );

  it('registers all 22 expected routes with metadata', () => {
    expect(ALL_ROUTES).toHaveLength(23);
    for (const route of ALL_ROUTES) {
      expect(getRouteMeta(route)).not.toBeNull();
      expect(getRouteMeta(`${route === '/' ? '' : route}/index.html`)).toEqual(getRouteMeta(route));
    }
  });

  it('renders a 404 page for unknown routes', () => {
    renderAt('/does-not-exist');
    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument();
  });
});
