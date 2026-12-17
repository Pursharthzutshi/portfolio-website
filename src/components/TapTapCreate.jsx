import { useState, useEffect } from 'react';
import {
  Sparkles,
  Wallet,
  CheckSquare,
  CalendarClock,
  Laptop,
  Clock,
  Expand,
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { FaApple, FaGooglePlay } from 'react-icons/fa';

const DEVELOPER_LINKS = {
  appStore: 'https://apps.apple.com/developer/pursharth-zutshi/id1856952308',
  playStore: 'https://play.google.com/store/apps/dev?id=6039030544696005344',
};

const PUBLISHED_APPS = [
  {
    name: 'Avenlith',
    subtitle: 'AI Notes & Smart Reply',
    category: 'Productivity · AI',
    description:
      'AI workspace that turns text, images, voice, PDFs, websites, and YouTube transcripts into organized notes and customizable message replies.',
    tech: ['React Native', 'Expo', 'Gemini / OpenRouter', 'Express', 'MongoDB'],
    appStoreUrl: 'https://apps.apple.com/us/app/avenlith/id6757496314',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.taptapcreate.ainotes',
    accent: '#FF5E3A',
    icon: Sparkles,
  },
  {
    name: 'Money Manager – Track Expenses',
    subtitle: 'Personal Finance & Receipt OCR',
    category: 'Finance · Utilities',
    description:
      'Track income, expenses, budgets, and spending trends with interactive charts, receipt OCR, biometric & PIN lock, and RevenueCat Pro subscriptions.',
    tech: ['React Native', 'Expo', 'ML Kit OCR', 'RevenueCat', 'Charts'],
    appStoreUrl: 'https://apps.apple.com/us/app/money-manager-track-expenses/id6755887312',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.taptapcreate.moneymanager',
    accent: '#3A86FF',
    icon: Wallet,
  },
  {
    name: 'Todo List - Organize & Achieve',
    subtitle: 'Tasks, Habits & Reminders',
    category: 'Productivity',
    description:
      'Cross-platform task manager with recurring schedules, priority filters, smart reminders, and RevenueCat subscription entitlements.',
    tech: ['React Native', 'Expo', 'Notifications', 'RevenueCat', 'AsyncStorage'],
    appStoreUrl: 'https://apps.apple.com/us/app/todo-list-organize-achieve/id6755927675',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.taptapcreate.TodoApp',
    accent: '#00F0FF',
    icon: CheckSquare,
  },
  {
    name: 'Age Calculator – DOB & Zodiac',
    subtitle: 'Date Breakdown & Insights',
    category: 'Utilities',
    description:
      'Instant age calculation, upcoming birthday countdowns, calendar insights, and zodiac details with native ads and Pro upgrade support.',
    tech: ['React Native', 'Expo', 'Calendars', 'RevenueCat', 'AdMob'],
    appStoreUrl: 'https://apps.apple.com/us/app/age-calculator-dob-zodiac/id6756681508',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.taptapcreate.agecalculator',
    accent: '#FF8A00',
    icon: CalendarClock,
  },
];

const MACOS_COMING_SOON = [
  {
    id: 'avenlith-mac',
    name: 'Avenlith for Mac',
    badge: 'Coming Soon · macOS',
    description:
      'Desktop AI workspace built for macOS with Smart Notes, an inline AI Assistant sidebar, Apple Notes import, Book Studio for multi-chapter writing, and cross-device Pro restore.',
    tech: ['Electron', 'React Native Web', 'macOS', 'AI Credits', 'StoreKit / RevenueCat'],
    accent: '#8B5CF6',
    screenshots: [
      {
        src: '/images/taptapcreate/avenlith-mac-1.jpg',
        label: 'AI Workspace',
        caption: 'Avenlith for Mac — Home AI workspace & credits overview',
      },
      {
        src: '/images/taptapcreate/avenlith-mac-2.jpg',
        label: 'Smart Notes & AI',
        caption: 'Avenlith for Mac — Smart Notes editor with inline AI Assistant',
      },
      {
        src: '/images/taptapcreate/avenlith-mac-3.jpg',
        label: 'Book Studio',
        caption: 'Avenlith for Mac — Book Studio long-form writing workspace',
      },
    ],
  },
  {
    id: 'todo-mac',
    name: 'TodoApp for Mac',
    badge: 'Coming Soon · macOS',
    description:
      'Native-integrated macOS task manager combining Electron with Swift/Objective-C++ bridges for Notification Center widgets, menu bar quick capture, multi-theme dashboards, and subtasks.',
    tech: ['Electron', 'Swift / Obj-C++', 'macOS Widgets', 'RevenueCat', 'PDF Export'],
    accent: '#3A86FF',
    screenshots: [
      {
        src: '/images/taptapcreate/todo-mac-1.jpg',
        label: 'Tasks Dashboard',
        caption: 'TodoApp for Mac — Clean daily tasks & progress workspace',
      },
      {
        src: '/images/taptapcreate/todo-mac-2.jpg',
        label: 'Dashboard Themes',
        caption: 'TodoApp for Mac — Pastel, Mint, Ocean, and Sunset themes',
      },
      {
        src: '/images/taptapcreate/todo-mac-3.jpg',
        label: 'macOS Widgets',
        caption: 'TodoApp for Mac — Native light & dark desktop widgets',
      },
    ],
  },
];

const MacShowcaseCard = ({ app, onOpenLightbox }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = app.screenshots[selectedIdx];

  return (
    <article className="glass-card ttc-mac-card">
      <div className="ttc-mac-header">
        <div>
          <div className="ttc-mac-title-row">
            <Laptop size={20} style={{ color: app.accent, flexShrink: 0 }} />
            <h3>{app.name}</h3>
          </div>
        </div>
        <span
          className="ttc-coming-badge"
          style={{
            borderColor: `${app.accent}55`,
            background: `${app.accent}1a`,
            color: '#fff',
          }}
        >
          <Clock size={13} style={{ color: app.accent }} />
          {app.badge}
        </span>
      </div>

      <button
        type="button"
        className="ttc-preview-frame"
        onClick={() => onOpenLightbox(app.screenshots, selectedIdx)}
        aria-label={`Expand ${current.caption}`}
      >
        <img src={current.src} alt={current.caption} loading="lazy" decoding="async" />
        <span className="ttc-expand-pill">
          <Expand size={14} /> Preview
        </span>
      </button>

      <div className="ttc-thumb-strip" role="tablist" aria-label={`${app.name} screenshots`}>
        {app.screenshots.map((shot, idx) => {
          const isActive = idx === selectedIdx;
          return (
            <button
              key={shot.src}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedIdx(idx)}
              className={`ttc-thumb-btn ${isActive ? 'active' : ''}`}
              style={isActive ? { borderColor: app.accent } : undefined}
            >
              <img src={shot.src} alt={shot.label} loading="lazy" decoding="async" />
              <span>{shot.label}</span>
            </button>
          );
        })}
      </div>

      <p className="ttc-card-desc">{app.description}</p>

      <div className="ttc-tech-list">
        {app.tech.map((item) => (
          <span key={item} className="ttc-tech-pill">
            {item}
          </span>
        ))}
      </div>
    </article>
  );
};

const TapTapCreate = () => {
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    if (!lightbox) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightbox(null);
      } else if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null
        );
      } else if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev
            ? { ...prev, index: (prev.index - 1 + prev.items.length) % prev.items.length }
            : null
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightbox]);

  const openLightbox = (items, index) => setLightbox({ items, index });

  return (
    <section id="taptapcreate" className="section ttc-section">
      <div className="bg-glow" style={{ top: '12%', left: '-12%', right: 'auto' }}></div>
      <div className="bg-glow-alt" style={{ bottom: '8%', right: '-12%', left: 'auto' }}></div>

      <div className="container">
        {/* Studio Header */}
        <div className="ttc-header">
          <span className="ttc-eyebrow">Indie App Studio</span>
          <h2 className="heading-lg" style={{ marginBottom: '1rem' }}>
            Tap Tap <span className="text-gradient">Create</span>
          </h2>
          <p className="ttc-subtitle">
            Simple, reliable AI and productivity apps built for iOS, Android, and macOS—shipped
            end-to-end with React Native, Express, and RevenueCat.
          </p>

          <div className="ttc-store-cta-group">
            <a
              href={DEVELOPER_LINKS.appStore}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <FaApple size={19} /> App Store Developer <ExternalLink size={15} />
            </a>
            <a
              href={DEVELOPER_LINKS.playStore}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <FaGooglePlay size={16} /> Google Play Developer <ExternalLink size={15} />
            </a>
          </div>
        </div>

        {/* Published Mobile Apps */}
        <div className="ttc-subblock">
          <div className="ttc-subblock-header">
            <h3>Published Apps</h3>
            <span className="ttc-live-pill">Live on App Store &amp; Google Play</span>
          </div>

          <div className="ttc-published-grid">
            {PUBLISHED_APPS.map((app) => {
              const Icon = app.icon;
              return (
                <article key={app.name} className="glass-card ttc-app-card">
                  <div className="ttc-app-top">
                    <div
                      className="ttc-app-icon"
                      style={{
                        background: `${app.accent}18`,
                        borderColor: `${app.accent}44`,
                        color: app.accent,
                      }}
                    >
                      <Icon size={24} />
                    </div>
                    <div>
                      <span className="ttc-app-category">{app.category}</span>
                      <h4 className="ttc-app-title">{app.name}</h4>
                      <p className="ttc-app-subtitle">{app.subtitle}</p>
                    </div>
                  </div>

                  <p className="ttc-card-desc">{app.description}</p>

                  <div className="ttc-tech-list">
                    {app.tech.map((item) => (
                      <span key={item} className="ttc-tech-pill">
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="ttc-app-links">
                    <a
                      href={app.appStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ttc-store-link"
                    >
                      <FaApple size={16} /> App Store
                    </a>
                    <a
                      href={app.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ttc-store-link"
                    >
                      <FaGooglePlay size={14} /> Google Play
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* macOS Desktop Apps - Coming Soon */}
        <div className="ttc-subblock" style={{ marginTop: '4.5rem' }}>
          <div className="ttc-subblock-header">
            <h3>macOS Desktop Apps</h3>
            <span className="ttc-soon-pill">In Development · Coming Soon</span>
          </div>

          <div className="ttc-mac-grid">
            {MACOS_COMING_SOON.map((app) => (
              <MacShowcaseCard key={app.id} app={app} onOpenLightbox={openLightbox} />
            ))}
          </div>
        </div>
      </div>

      {/* Screenshot Lightbox */}
      {lightbox && (
        <div
          className="ttc-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Screenshot preview"
          onClick={() => setLightbox(null)}
        >
          <div className="ttc-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="ttc-lightbox-close"
              onClick={() => setLightbox(null)}
              aria-label="Close preview"
            >
              <X size={20} />
            </button>

            <img
              src={lightbox.items[lightbox.index].src}
              alt={lightbox.items[lightbox.index].caption}
            />

            <div className="ttc-lightbox-bar">
              <p>{lightbox.items[lightbox.index].caption}</p>
              <div className="ttc-lightbox-nav">
                <button
                  type="button"
                  onClick={() =>
                    setLightbox((prev) => ({
                      ...prev,
                      index: (prev.index - 1 + prev.items.length) % prev.items.length,
                    }))
                  }
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft size={18} />
                </button>
                <span>
                  {lightbox.index + 1} / {lightbox.items.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setLightbox((prev) => ({
                      ...prev,
                      index: (prev.index + 1) % prev.items.length,
                    }))
                  }
                  aria-label="Next screenshot"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .ttc-section {
          position: relative;
          overflow: hidden;
        }

        .ttc-header {
          text-align: center;
          max-width: 760px;
          margin: 0 auto 4rem;
        }

        .ttc-eyebrow {
          display: inline-block;
          color: var(--primary);
          font-weight: 600;
          font-size: 0.85rem;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 0.75rem;
        }

        .ttc-subtitle {
          color: var(--text-muted);
          font-size: 1.1rem;
          margin: 0 auto 2rem;
          max-width: 660px;
        }

        .ttc-store-cta-group {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .ttc-subblock-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .ttc-subblock-header h3 {
          font-size: 1.5rem;
          margin: 0;
        }

        .ttc-live-pill,
        .ttc-soon-pill {
          font-family: var(--font-heading);
          font-size: 0.82rem;
          font-weight: 600;
          padding: 0.35rem 0.9rem;
          border-radius: 999px;
        }

        .ttc-live-pill {
          background: rgba(16, 185, 129, 0.12);
          color: #6ee7b7;
          border: 1px solid rgba(16, 185, 129, 0.3);
        }

        .ttc-soon-pill {
          background: rgba(139, 92, 246, 0.14);
          color: #c4b5fd;
          border: 1px solid rgba(139, 92, 246, 0.35);
        }

        .ttc-published-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 270px), 1fr));
          gap: 1.75rem;
        }

        .ttc-app-card {
          display: flex;
          flex-direction: column;
          gap: 1.15rem;
        }

        .ttc-app-top {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
        }

        .ttc-app-icon {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          border: 1px solid;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .ttc-app-category {
          display: block;
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--text-muted);
          margin-bottom: 0.2rem;
        }

        .ttc-app-title {
          font-size: 1.2rem;
          margin: 0 0 0.15rem;
        }

        .ttc-app-subtitle {
          font-size: 0.88rem;
          color: var(--primary);
          font-weight: 500;
        }

        .ttc-card-desc {
          color: var(--text-muted);
          font-size: 0.95rem;
          line-height: 1.65;
          flex-grow: 1;
        }

        .ttc-tech-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
        }

        .ttc-tech-pill {
          font-size: 0.78rem;
          padding: 0.28rem 0.7rem;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--surface-border);
          color: var(--text-main);
        }

        .ttc-app-links {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem;
          padding-top: 1rem;
          border-top: 1px solid var(--surface-border);
          margin-top: auto;
        }

        .ttc-store-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          padding: 0.6rem 0.65rem;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--surface-border);
          font-size: 0.84rem;
          font-weight: 500;
          white-space: nowrap;
          color: var(--text-main);
          transition: var(--transition);
        }

        .ttc-store-link:hover {
          background: rgba(255, 94, 58, 0.14);
          border-color: var(--primary);
          color: #fff;
        }

        .ttc-mac-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr));
          gap: 2rem;
        }

        .ttc-mac-card {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .ttc-mac-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .ttc-mac-title-row {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .ttc-mac-title-row h3 {
          font-size: 1.35rem;
          margin: 0;
        }

        .ttc-coming-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.3rem 0.75rem;
          border-radius: 999px;
          border: 1px solid;
          font-size: 0.78rem;
          font-weight: 600;
          font-family: var(--font-heading);
        }

        .ttc-preview-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid var(--surface-border);
          background: #0d0e12;
          cursor: pointer;
          padding: 0;
          display: block;
        }

        .ttc-preview-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.35s ease;
        }

        .ttc-preview-frame:hover img {
          transform: scale(1.02);
        }

        .ttc-expand-pill {
          position: absolute;
          right: 0.75rem;
          bottom: 0.75rem;
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.35rem 0.7rem;
          border-radius: 999px;
          background: rgba(10, 10, 11, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.16);
          color: #fff;
          font-size: 0.76rem;
          font-weight: 500;
          backdrop-filter: blur(8px);
        }

        .ttc-thumb-strip {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.65rem;
        }

        .ttc-thumb-btn {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--surface-border);
          border-radius: 10px;
          padding: 0.35rem;
          cursor: pointer;
          color: var(--text-muted);
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          text-align: left;
          transition: var(--transition);
        }

        .ttc-thumb-btn img {
          width: 100%;
          aspect-ratio: 16 / 10;
          object-fit: cover;
          border-radius: 6px;
          display: block;
        }

        .ttc-thumb-btn span {
          font-size: 0.74rem;
          font-weight: 500;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          padding: 0 0.2rem;
        }

        .ttc-thumb-btn.active,
        .ttc-thumb-btn:hover {
          background: rgba(255, 255, 255, 0.07);
          color: var(--text-main);
        }

        .ttc-lightbox {
          position: fixed;
          inset: 0;
          z-index: 2000;
          background: rgba(5, 5, 7, 0.88);
          backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
        }

        .ttc-lightbox-inner {
          position: relative;
          max-width: 1080px;
          width: 100%;
          background: #121318;
          border: 1px solid var(--surface-border);
          border-radius: 16px;
          padding: 1rem;
          box-shadow: 0 25px 60px rgba(0, 0, 0, 0.7);
        }

        .ttc-lightbox-inner img {
          width: 100%;
          max-height: 75vh;
          object-fit: contain;
          border-radius: 10px;
          display: block;
          background: #0a0a0b;
        }

        .ttc-lightbox-close {
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(10, 10, 11, 0.85);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 2;
        }

        .ttc-lightbox-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          flex-wrap: wrap;
          padding: 0.85rem 0.25rem 0.25rem;
          color: var(--text-muted);
          font-size: 0.9rem;
        }

        .ttc-lightbox-nav {
          display: flex;
          align-items: center;
          gap: 0.65rem;
        }

        .ttc-lightbox-nav button {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 1px solid var(--surface-border);
          background: rgba(255, 255, 255, 0.05);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }
      `}</style>
    </section>
  );
};

export default TapTapCreate;
