import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from './LanguageSwitcher';
import {
  ActivityIcon,
  ArchiveIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  ChartLineIcon,
  ChevronDownIcon,
  CircleCheckIcon,
  CpuIcon,
  DownloadIcon,
  FileChartColumnIcon,
  FileDocIcon,
  GitHubIcon,
  GitHubOutlineIcon,
  GlobeIcon,
  LayersIcon,
  MenuIcon,
  MicStandIcon,
  NewspaperIcon,
  ShieldCheckIcon,
  ShieldIcon,
  SparklesIcon,
  TeamIcon,
  UserIcon,
} from './Icons';

type DropdownKey = 'products' | 'about' | null;

export function Navbar() {
  const { t } = useTranslation();
  const location = useLocation();
  const isHome = location.pathname === '/';

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);

  const headerRef = useRef<HTMLElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const productsBtnRef = useRef<HTMLButtonElement>(null);
  const aboutBtnRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 140);
  }, [clearCloseTimer]);

  const closeAll = useCallback(() => {
    clearCloseTimer();
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [clearCloseTimer]);

  useEffect(() => {
    closeAll();
  }, [location.pathname, location.hash, closeAll]);

  useEffect(() => {
    return () => clearCloseTimer();
  }, [clearCloseTimer]);

  useEffect(() => {
    const onDocumentClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (menuBtnRef.current && !menuBtnRef.current.contains(target)) {
        if (target instanceof Element && !target.closest('#nav')) {
          setMobileOpen(false);
        } else if (!(target instanceof Element)) {
          setMobileOpen(false);
        }
      }
      if (!(target instanceof Element) || !target.closest('.nav-dropdown')) {
        setOpenDropdown(null);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (openDropdown) {
        const trigger = openDropdown === 'products' ? productsBtnRef.current : aboutBtnRef.current;
        setOpenDropdown(null);
        trigger?.focus();
      }
      if (mobileOpen) {
        setMobileOpen(false);
        menuBtnRef.current?.focus();
      }
    };

    const onFocusIn = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof Element) || !target.closest('header')) {
        setMobileOpen(false);
      }
    };

    document.addEventListener('click', onDocumentClick);
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('focusin', onFocusIn);
    return () => {
      document.removeEventListener('click', onDocumentClick);
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('focusin', onFocusIn);
    };
  }, [mobileOpen, openDropdown]);

  const handleMobileToggle = () => {
    const next = !mobileOpen;
    setMobileOpen(next);
    if (next) {
      window.requestAnimationFrame(() => {
        navRef.current?.querySelector<HTMLAnchorElement>('a')?.focus({ preventScroll: true });
      });
    }
  };

  const handleDropdownMouseEnter = (key: Exclude<DropdownKey, null>) => {
    if (window.innerWidth > 900) {
      clearCloseTimer();
      setOpenDropdown(key);
    }
  };

  const handleDropdownMouseLeave = () => {
    if (window.innerWidth > 900) {
      scheduleClose();
    }
  };

  const handleDropdownClick = (key: Exclude<DropdownKey, null>, event: React.MouseEvent) => {
    event.stopPropagation();
    clearCloseTimer();
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  const productsOpen = openDropdown === 'products';
  const aboutOpen = openDropdown === 'about';
  const anchorHref = (hash: string) => (isHome ? `#${hash}` : `/#${hash}`);

  return (
    <header ref={headerRef}>
      <div className="wrap head">
        <Link className="brand" to="/">
          <img src="/assets/app-icon.png" alt="" />
          {t('common.brandName')}
        </Link>
        <nav
          id="nav"
          ref={navRef}
          aria-label={t('nav.mainAria')}
          className={mobileOpen ? 'open' : undefined}
        >
          <div
            className="nav-dropdown"
            onMouseEnter={() => handleDropdownMouseEnter('products')}
            onMouseLeave={handleDropdownMouseLeave}
          >
            <button
              ref={productsBtnRef}
              type="button"
              id="products-toggle"
              className="nav-trigger"
              aria-expanded={productsOpen}
              aria-controls="products-menu"
              onClick={(e) => handleDropdownClick('products', e)}
            >
              {t('nav.products')}
              <ChevronDownIcon />
            </button>
            <div
              id="products-menu"
              className="mega-menu"
              hidden={!productsOpen}
              onMouseEnter={() => handleDropdownMouseEnter('products')}
              onMouseLeave={handleDropdownMouseLeave}
            >
              <div className="mega-head">
                <div>
                  <strong>{t('megaProducts.title')}</strong>
                  <span>{t('megaProducts.subtitle')}</span>
                </div>
                <span className="mega-badge">{t('megaProducts.badge')}</span>
              </div>
              <div className="mega-grid">
                <div className="mega-col">
                  <div>
                    <p className="mega-group-label">{t('megaProducts.groups.intake')}</p>
                    <div className="mega-list">
                      <Link className="mega-item" to="/products/voice-recognition/">
                        <span className="mega-icon"><MicStandIcon /></span>
                        <span className="mega-item-text">
                          <span className="mega-item-title">{t('megaProducts.items.voice.title')}</span>
                          <span className="mega-item-sub">{t('megaProducts.items.voice.sub')}</span>
                        </span>
                      </Link>
                      <Link className="mega-item" to="/products/form-filling/">
                        <span className="mega-icon"><SparklesIcon /></span>
                        <span className="mega-item-text">
                          <span className="mega-item-title">{t('megaProducts.items.formFilling.title')}</span>
                          <span className="mega-item-sub">{t('megaProducts.items.formFilling.sub')}</span>
                        </span>
                      </Link>
                      <Link className="mega-item" to="/products/template-studio/">
                        <span className="mega-icon"><LayersIcon /></span>
                        <span className="mega-item-text">
                          <span className="mega-item-title">{t('megaProducts.items.templateStudio.title')}</span>
                          <span className="mega-item-sub">{t('megaProducts.items.templateStudio.sub')}</span>
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="mega-col">
                  <div>
                    <p className="mega-group-label">{t('megaProducts.groups.ai')}</p>
                    <div className="mega-list">
                      <Link className="mega-item" to="/products/llm-providers/">
                        <span className="mega-icon"><CpuIcon /></span>
                        <span className="mega-item-text">
                          <span className="mega-item-title">{t('megaProducts.items.llmProviders.title')}</span>
                          <span className="mega-item-sub">{t('megaProducts.items.llmProviders.sub')}</span>
                        </span>
                      </Link>
                      <Link className="mega-item" to="/products/service-analyzer/">
                        <span className="mega-icon"><ActivityIcon /></span>
                        <span className="mega-item-text">
                          <span className="mega-item-title">{t('megaProducts.items.serviceAnalyzer.title')}</span>
                          <span className="mega-item-sub">{t('megaProducts.items.serviceAnalyzer.sub')}</span>
                        </span>
                      </Link>
                      <Link className="mega-item" to="/products/languages/">
                        <span className="mega-icon"><GlobeIcon /></span>
                        <span className="mega-item-text">
                          <span className="mega-item-title">{t('megaProducts.items.languages.title')}</span>
                          <span className="mega-item-sub">{t('megaProducts.items.languages.sub')}</span>
                        </span>
                      </Link>
                    </div>
                  </div>
                  <div>
                    <p className="mega-group-label">{t('megaProducts.groups.insights')}</p>
                    <div className="mega-list">
                      <Link className="mega-item" to="/products/submissions-analytics/">
                        <span className="mega-icon"><ChartLineIcon /></span>
                        <span className="mega-item-text">
                          <span className="mega-item-title">{t('megaProducts.items.submissions.title')}</span>
                          <span className="mega-item-sub">{t('megaProducts.items.submissions.sub')}</span>
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="mega-col">
                  <div>
                    <p className="mega-group-label">{t('megaProducts.groups.compliance')}</p>
                    <div className="mega-list">
                      <Link className="mega-item" to="/products/digital-signing/">
                        <span className="mega-icon"><ShieldCheckIcon /></span>
                        <span className="mega-item-text">
                          <span className="mega-item-title">{t('megaProducts.items.digitalSigning.title')}</span>
                          <span className="mega-item-sub">{t('megaProducts.items.digitalSigning.sub')}</span>
                        </span>
                      </Link>
                      <Link className="mega-item" to="/products/profile-context/">
                        <span className="mega-icon"><UserIcon /></span>
                        <span className="mega-item-text">
                          <span className="mega-item-title">{t('megaProducts.items.profileContext.title')}</span>
                          <span className="mega-item-sub">{t('megaProducts.items.profileContext.sub')}</span>
                        </span>
                      </Link>
                      <Link className="mega-item" to="/products/template-packs/">
                        <span className="mega-icon"><ArchiveIcon /></span>
                        <span className="mega-item-text">
                          <span className="mega-item-title">{t('megaProducts.items.templatePacks.title')}</span>
                          <span className="mega-item-sub">{t('megaProducts.items.templatePacks.sub')}</span>
                        </span>
                      </Link>
                    </div>
                  </div>
                  <div>
                    <p className="mega-group-label">{t('megaProducts.groups.insights')}</p>
                    <div className="mega-list">
                      <Link className="mega-item" to="/products/periodic-reports/">
                        <span className="mega-icon"><FileChartColumnIcon /></span>
                        <span className="mega-item-text">
                          <span className="mega-item-title">{t('megaProducts.items.periodicReports.title')}</span>
                          <span className="mega-item-sub">{t('megaProducts.items.periodicReports.sub')}</span>
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mega-foot">
                <span>{t('megaProducts.footText')}</span>
                <Link to="/products/">
                  {t('megaProducts.footLink')}
                  <ArrowRightIcon />
                </Link>
              </div>
            </div>
          </div>

          <Link to="/tutorial/">{t('nav.tutorial')}</Link>

          {isHome ? (
            <>
              <a href={anchorHref('how-it-works')}>{t('nav.howItWorks')}</a>
              <a href={anchorHref('gsoc')}>{t('nav.gsoc')}</a>
            </>
          ) : (
            <>
              <Link to={anchorHref('how-it-works')}>{t('nav.howItWorks')}</Link>
              <Link to={anchorHref('gsoc')}>{t('nav.gsoc')}</Link>
            </>
          )}

          <div
            className="nav-dropdown"
            onMouseEnter={() => handleDropdownMouseEnter('about')}
            onMouseLeave={handleDropdownMouseLeave}
          >
            <button
              ref={aboutBtnRef}
              type="button"
              id="about-toggle"
              className="nav-trigger"
              aria-expanded={aboutOpen}
              aria-controls="about-menu"
              onClick={(e) => handleDropdownClick('about', e)}
            >
              {t('nav.about')}
              <ChevronDownIcon />
            </button>
            <div
              id="about-menu"
              className="mega-menu mega-about"
              hidden={!aboutOpen}
              onMouseEnter={() => handleDropdownMouseEnter('about')}
              onMouseLeave={handleDropdownMouseLeave}
            >
              <div className="mega-head">
                <div>
                  <strong>{t('megaAbout.title')}</strong>
                  <span>{t('megaAbout.subtitle')}</span>
                </div>
                <span className="mega-badge">{t('megaAbout.badge')}</span>
              </div>
              <div className="mega-grid mega-grid-2">
                <div className="mega-col">
                  <div>
                    <p className="mega-group-label">{t('megaAbout.groups.organization')}</p>
                    <div className="mega-list">
                      <Link className="mega-item" to="/about/team/">
                        <span className="mega-icon"><TeamIcon /></span>
                        <span className="mega-item-text">
                          <span className="mega-item-title">{t('megaAbout.items.team.title')}</span>
                          <span className="mega-item-sub">{t('megaAbout.items.team.sub')}</span>
                        </span>
                      </Link>
                      <Link className="mega-item" to="/about/news/">
                        <span className="mega-icon"><NewspaperIcon /></span>
                        <span className="mega-item-text">
                          <span className="mega-item-title">{t('megaAbout.items.news.title')}</span>
                          <span className="mega-item-sub">{t('megaAbout.items.news.sub')}</span>
                        </span>
                      </Link>
                      <a className="mega-item" href="https://www.digitalpublicgoods.net/r/fireform">
                        <span className="mega-icon"><CircleCheckIcon /></span>
                        <span className="mega-item-text">
                          <span className="mega-item-title">{t('megaAbout.items.dpga.title')}</span>
                          <span className="mega-item-sub">{t('megaAbout.items.dpga.sub')}</span>
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
                <div className="mega-col">
                  <div>
                    <p className="mega-group-label">{t('megaAbout.groups.community')}</p>
                    <div className="mega-list">
                      <Link className="mega-item" to="/about/contribute/">
                        <span className="mega-icon"><GitHubOutlineIcon /></span>
                        <span className="mega-item-text">
                          <span className="mega-item-title">{t('megaAbout.items.contribute.title')}</span>
                          <span className="mega-item-sub">{t('megaAbout.items.contribute.sub')}</span>
                        </span>
                      </Link>
                      <Link className="mega-item" to="/privacy/">
                        <span className="mega-icon"><ShieldIcon /></span>
                        <span className="mega-item-text">
                          <span className="mega-item-title">{t('megaAbout.items.privacy.title')}</span>
                          <span className="mega-item-sub">{t('megaAbout.items.privacy.sub')}</span>
                        </span>
                      </Link>
                      <Link className="mega-item" to="/terms/">
                        <span className="mega-icon"><FileDocIcon /></span>
                        <span className="mega-item-text">
                          <span className="mega-item-title">{t('megaAbout.items.terms.title')}</span>
                          <span className="mega-item-sub">{t('megaAbout.items.terms.sub')}</span>
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mega-foot">
                <span>{t('megaAbout.footText')}</span>
                <Link to="/about/">
                  {t('megaAbout.footLink')}
                  <ArrowRightIcon />
                </Link>
              </div>
            </div>
          </div>

          {isHome ? (
            <a href={anchorHref('contact')}>{t('nav.contactUs')}</a>
          ) : (
            <Link to={anchorHref('contact')}>{t('nav.contactUs')}</Link>
          )}

          <a className="mobile-only" href="https://github.com/fireform-core">
            {t('common.github')}
            <ArrowUpRightIcon />
          </a>
          <LanguageSwitcher variant="mobile" />
        </nav>

        <div className="actions">
          <LanguageSwitcher variant="desktop" />
          <a className="smallbtn git" href="https://github.com/fireform-core">
            <GitHubIcon />
            {t('common.github')}
          </a>
          <Link className="smallbtn primary" to="/download/">
            <DownloadIcon />
            {t('common.download')}
          </Link>
          <button
            ref={menuBtnRef}
            type="button"
            id="menu"
            aria-label={t('nav.menuAria')}
            aria-expanded={mobileOpen}
            aria-controls="nav"
            onClick={handleMobileToggle}
          >
            <MenuIcon />
          </button>
        </div>
      </div>
    </header>
  );
}
