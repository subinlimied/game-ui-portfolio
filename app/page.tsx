'use client';

import { useCallback, useEffect, useState } from 'react';
import { assetSize } from './asset-size';
import { copy } from './copy';
import {
  allProjects,
  casualTitles,
  motionReel,
  personalWorks,
  shippedTitles,
  totalShots,
  type Lang,
  type Project,
  type Text,
} from './projects';

const pick = (t: Text, lang: Lang) => t[lang];

/** 이미지의 실제 비율. 갤러리 타일이 레터박스 없이 원본 비율로 그려지도록 한다. */
function ratioOf(src: string) {
  const size = assetSize[src];
  return size ? size[0] / size[1] : 9 / 16;
}

/** 애니메이션 캡처인지. MOTION 배지 표시에 쓴다. */
const isMotion = (src: string) => assetSize[src]?.[2] === true;

/**
 * 히어로 목업에 쓸 움직이는 캡처. 세로 화면만 고른다.
 * /media/ 의 커버는 library 클립과 내용이 겹쳐 제외한다.
 */
const heroClips = Object.keys(assetSize)
  .filter((src) => {
    const [w, h, anim] = assetSize[src];
    return anim && h > w && src.startsWith('/library/');
  })
  .sort();

/**
 * 첫 화면에 쓰는 정지 캡처. 서버와 클라이언트가 같은 것을 그려야 하므로 고정한다.
 * 모션을 줄이도록 설정한 사용자에게는 이 상태가 그대로 남는다.
 */
const initialClips = [
  '/library/mushroom-hero/03_stage_map.webp',
  '/library/deathcrow/04_ingame_02.webp',
  '/library/bounty-pang/05_growth_package.webp',
];

function shuffledTrio(exclude: string[]) {
  const pool = heroClips.filter((src) => !exclude.includes(src));
  const picked: string[] = [];
  while (picked.length < 3 && pool.length > 0) {
    picked.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
  }
  return picked;
}

/**
 * 히어로의 기기 목업 3대. 정지 캡처로 먼저 그린 뒤(첫 화면이 빨리 뜨도록),
 * 움직이는 캡처를 하나씩 받아 와 페이드로 갈아 끼우고 계속 순환시킨다.
 */
type HeroSlot = { src: string; prev: string | null };

function HeroDevices() {
  const [clips, setClips] = useState<HeroSlot[]>(() =>
    initialClips.map((src) => ({ src, prev: null })),
  );

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) return;

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;

    // 다음에 보여 줄 캡처를 미리 받아 둔다. 교체 순간에 빈 칸이 생기지 않게.
    const preload = (src: string) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = img.onerror = () => resolve();
        img.src = src;
      });

    void (async () => {
      // 화면에 걸린 3장을 클로저 안에서 직접 들고 간다.
      // state 를 참조하면 순환 함수가 처음 값에 묶여 버린다.
      let current = shuffledTrio([]);
      await Promise.all(current.map(preload));
      if (cancelled) return;
      setClips(current.map((src) => ({ src, prev: null })));

      // 한 대씩 번갈아 바꿔서 화면 전체가 동시에 흔들리지 않게 한다.
      let slot = 0;
      const rotate = async () => {
        const rest = heroClips.filter((src) => !current.includes(src));
        const chosen = rest[Math.floor(Math.random() * rest.length)];
        await preload(chosen);
        if (cancelled) return;
        const outgoing = current[slot];
        current = current.map((src, i) => (i === slot ? chosen : src));
        const at = slot;
        setClips((prev) =>
          prev.map((c, i) =>
            i === at ? { src: chosen, prev: outgoing } : { ...c, prev: null },
          ),
        );
        slot = (slot + 1) % 3;
        timer = setTimeout(rotate, 4200);
      };
      timer = setTimeout(rotate, 4200);
    })();

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
    // 최초 마운트에서 한 번만 순환을 시작한다.
  }, []);

  const clearPrev = (at: number) =>
    setClips((prev) =>
      prev.map((c, i) => (i === at ? { ...c, prev: null } : c)),
    );

  return (
    <div className="hero-visual" aria-hidden="true">
      {['a', 'b', 'c'].map((slot, i) => (
        <div className={`hero-device hero-device-${slot}`} key={slot}>
          {/* 새 캡처는 항상 불투명하게 깔린다. 애니메이션이 돌지 않아도 보인다. */}
          <img src={clips[i].src} alt="" decoding="async" />
          {/* 이전 캡처가 그 위에서 사라진다. 페이드가 없더라도 화면은 비지 않는다. */}
          {clips[i].prev && (
            <img
              key={clips[i].prev}
              className="hero-clip-out"
              src={clips[i].prev}
              alt=""
              onAnimationEnd={() => clearPrev(i)}
            />
          )}
        </div>
      ))}
    </div>
  );
}

function ProjectCard({
  project,
  lang,
  onOpen,
}: {
  project: Project;
  lang: Lang;
  onOpen: (p: Project) => void;
}) {
  return (
    <article className="project-card">
      <button
        className="project-button"
        onClick={() => onOpen(project)}
        aria-label={`${project.title} — ${pick(copy.openProject, lang)}`}
      >
        <div
          className="project-media"
          style={{ '--accent': project.accent } as React.CSSProperties}
        >
          <span className="project-index">{project.index}</span>
          <img
            src={project.cover}
            alt={`${project.title} ${pick(copy.gameUiScreen, lang)}`}
            loading="lazy"
          />
          <span className="media-status">
            {project.period ?? 'SHIPPED'} <b aria-hidden="true">↗</b>
          </span>
        </div>
        <div className="project-meta">
          <h3>{project.title}</h3>
          <p>{pick(project.genre, lang)}</p>
          <p>
            {project.gallery.length} {pick(copy.views, lang)}
          </p>
        </div>
      </button>
    </article>
  );
}

export default function Home() {
  const [lang, setLang] = useState<Lang>('ko');
  const [selected, setSelected] = useState<Project | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem('portfolio-lang');
    if (saved === 'ko' || saved === 'en') setLang(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem('portfolio-lang', lang);
  }, [lang]);

  useEffect(() => {
    if (!selected) return;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) =>
      event.key === 'Escape' && setSelected(null);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [selected]);

  const t = useCallback((text: Text) => text[lang], [lang]);
  const openProject = useCallback(
    (project: Project) => setSelected(project),
    [],
  );

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label={t(copy.toHome)}>
          {t(copy.wordmark)}
        </a>
        <nav aria-label={t(copy.mainMenu)}>
          <a href="#work">{t(copy.navWork)}</a>
          <a href="#motion">{t(copy.navMotion)}</a>
          <a href="#personal">{t(copy.navPersonal)}</a>
          <a href="#about">{t(copy.navAbout)}</a>
        </nav>
        <div className="header-end">
          <div
            className="lang-switch"
            role="group"
            aria-label={t(copy.langLabel)}
          >
            <button
              type="button"
              onClick={() => setLang('ko')}
              aria-pressed={lang === 'ko'}
            >
              KO
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      <section className="hero" id="top">
        <HeroDevices />
        <p className="eyebrow">{t(copy.heroEyebrow)}</p>
        <h1>
          {t(copy.heroTitleA)}
          <span>{t(copy.heroTitleB)}</span>
        </h1>
        <div className="hero-footer">
          <p className="lined">{t(copy.heroBody)}</p>
          <a
            className="round-link"
            href="#work"
            aria-label={t(copy.exploreAria)}
          >
            <span>{t(copy.explore)}</span>
            <b aria-hidden="true">↘</b>
          </a>
        </div>
      </section>

      <section className="stats" aria-label={t(copy.statsAria)}>
        <div>
          <strong>{allProjects.length}</strong>
          <span>{t(copy.statTitles)}</span>
        </div>
        <div>
          <strong>{totalShots}</strong>
          <span>{t(copy.statShots)}</span>
        </div>
        <p className="lined">{t(copy.statsNote)}</p>
      </section>

      <section className="work-section" id="work">
        <div className="section-heading">
          <p>{t(copy.workEyebrow)}</p>
          <p>{t(copy.workHint)}</p>
        </div>

        <div className="group-heading">
          <h2>{t(copy.groupShipped)}</h2>
          <p>{t(copy.groupShippedNote)}</p>
        </div>
        <div className="project-grid featured-grid">
          {shippedTitles.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              lang={lang}
              onOpen={openProject}
            />
          ))}
        </div>

        <div className="group-heading">
          <h2>{t(copy.groupCasual)}</h2>
          <p>{t(copy.groupCasualNote)}</p>
        </div>
        <div className="project-grid casual-grid">
          {casualTitles.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              lang={lang}
              onOpen={openProject}
            />
          ))}
        </div>
      </section>

      <section className="motion-section" id="motion">
        <div className="section-heading light">
          <p>{t(copy.motionEyebrow)}</p>
          <p>{t(copy.motionHint)}</p>
        </div>
        <div className="motion-intro">
          <h2 className="lined">{t(copy.motionTitle)}</h2>
          <p>{t(copy.motionBody)}</p>
        </div>
        <div className="motion-reel">
          {motionReel.map((item, index) => (
            <figure key={item.f}>
              <div>
                <img
                  src={item.f}
                  alt={`${t(item)} ${t(copy.motionCase)}`}
                  loading="lazy"
                />
                <span>0{index + 1}</span>
              </div>
              <figcaption>{t(item)}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="personal-section" id="personal">
        <div className="section-heading">
          <p>{t(copy.personalEyebrow)}</p>
          <p>{t(copy.personalHint)}</p>
        </div>
        <div className="personal-intro">
          <h2 className="lined">{t(copy.personalTitle)}</h2>
          <p>{t(copy.personalBody)}</p>
        </div>
        <div className="personal-grid">
          {personalWorks.map((item, index) => (
            <figure
              key={item.f}
              className={index < 2 ? 'personal-featured' : ''}
            >
              <div
                className="personal-media"
                style={{ aspectRatio: String(ratioOf(item.f)) }}
              >
                <img
                  src={item.f}
                  alt={t(item)}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {t(item)}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="approach">
        <p className="eyebrow">{t(copy.approachEyebrow)}</p>
        <h2 className="lined">{t(copy.approachTitle)}</h2>
        <div className="approach-copy">
          <p>{t(copy.approachBody)}</p>
          <ul>
            {copy.approachItems.map((item, index) => (
              <li key={item.en}>
                <span>0{index + 1}</span>
                {t(item)}
                <b aria-hidden="true">→</b>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="about" id="about">
        <p className="eyebrow">{t(copy.aboutEyebrow)}</p>
        <div className="about-body">
          <div>
            <h2>{t(copy.aboutName)}</h2>
            <p className="about-role">{t(copy.aboutRole)}</p>
          </div>
          <div>
            <p className="about-text">{t(copy.aboutBody)}</p>
            <p className="about-skills-label">{t(copy.aboutSkillsLabel)}</p>
            <ul className="about-skills">
              {copy.aboutSkills.map((skill) => (
                <li key={skill.en}>{t(skill)}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <footer>
        <div>
          <span className="footer-mark" aria-hidden="true">
            ✦
          </span>
          <p>{t(copy.footerThanks)}</p>
        </div>
        <p className="lined footer-note">{t(copy.footerNote)}</p>
        <a href="#top">{t(copy.backToTop)}</a>
      </footer>

      {selected && (
        <div
          className="dialog-overlay"
          onMouseDown={(event) =>
            event.target === event.currentTarget && setSelected(null)
          }
        >
          <section
            className="portfolio-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            aria-describedby="project-dialog-description"
          >
            <button
              className="dialog-close"
              onClick={() => setSelected(null)}
              aria-label={t(copy.dialogClose)}
            >
              ×
            </button>
            <header className="dialog-heading">
              <p className="dialog-index">
                {t(copy.dialogProject)} {selected.index} /{' '}
                {String(allProjects.length).padStart(2, '0')}
              </p>
              <h2 id="project-dialog-title">{selected.title}</h2>
              <p id="project-dialog-description">{t(selected.summary)}</p>
              <div className="focus-list">
                {selected.focus.map((item) => (
                  <span key={item.en}>{t(item)}</span>
                ))}
              </div>
              <dl className="dialog-facts">
                <div>
                  <dt>{t(copy.labelGenre)}</dt>
                  <dd>{t(selected.genre)}</dd>
                </div>
                {selected.role && (
                  <div>
                    <dt>{t(copy.labelRole)}</dt>
                    <dd>{t(selected.role)}</dd>
                  </div>
                )}
                {selected.period && (
                  <div>
                    <dt>{t(copy.labelPeriod)}</dt>
                    <dd>{selected.period}</dd>
                  </div>
                )}
                {selected.team && (
                  <div>
                    <dt>{t(copy.labelTeam)}</dt>
                    <dd>{t(selected.team)}</dd>
                  </div>
                )}
                {selected.release && (
                  <div>
                    <dt>{t(copy.labelRelease)}</dt>
                    <dd>{t(selected.release)}</dd>
                  </div>
                )}
              </dl>
            </header>

            {selected.highlights && (
              <section className="dialog-highlights">
                <h3>{t(copy.labelHighlights)}</h3>
                <ul>
                  {selected.highlights.map((item, index) => (
                    <li key={item.en}>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <p>{t(item)}</p>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <div
              className="dialog-hero"
              style={{ '--accent': selected.accent } as React.CSSProperties}
            >
              <img
                src={selected.cover}
                alt={`${selected.title} ${t(copy.gameUiScreen)}`}
              />
              <p>
                <span aria-hidden="true">▦</span> {t(copy.dialogArchive)}
              </p>
            </div>

            <div className="dialog-gallery">
              {selected.gallery.map((shot, index) => {
                const ratio = ratioOf(shot.f);
                return (
                  <figure
                    key={shot.f}
                    className={ratio > 1.15 ? 'gallery-wide' : ''}
                  >
                    <div
                      className="gallery-media"
                      style={{ aspectRatio: String(ratio) }}
                    >
                      <img
                        src={shot.f}
                        alt={`${selected.title} — ${t(shot)}`}
                        loading="lazy"
                        decoding="async"
                      />
                      {isMotion(shot.f) && (
                        <span className="gif-badge">{t(copy.motionBadge)}</span>
                      )}
                    </div>
                    <figcaption>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      {t(shot)}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
            <p className="dialog-end">
              {t(copy.dialogEnd)} · {selected.title.toUpperCase()}
            </p>
          </section>
        </div>
      )}
    </main>
  );
}
