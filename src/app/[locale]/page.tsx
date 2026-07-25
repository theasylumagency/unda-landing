import { notFound } from "next/navigation";
import { getHomeContent } from "@/content/home";
import { isLocale } from "@/lib/i18n";
import { LocaleSwitch } from "../locale-switch";
import { OperatorDemo } from "../operator-demo";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const content = getHomeContent(locale);
  const otherLocale = locale === "en" ? "ka" : "en";

  return (
    <>
      <header className="site-header">
        <a
          className="wordmark"
          href={`/${locale}#top`}
          aria-label={content.navigation.homeLabel}
        >
          unda<span>.ai</span>
        </a>
        <nav aria-label={content.navigation.label}>
          <a href="#live-demo">{content.navigation.demo}</a>
          <a href="#roles">{content.navigation.operators}</a>
          <LocaleSwitch
            targetLocale={otherLocale}
            ariaLabel={otherLocale === "ka" ? "ქართული" : "English"}
          />
          <a className="header-cta" href="#start">
            {content.navigation.start} <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="top" aria-labelledby="hero-title">
          <video
            className="hero-video hero-video-desktop"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          >
            <source src="/video/hero-video_3.webm" type="video/webm" />
            <source src="/video/hero-video_3.mp4" type="video/mp4" />
          </video>
          <video
            className="hero-video hero-video-mobile"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          >
            <source src="/video/hero-mobile.webm" type="video/webm" />
            <source src="/video/hero-mobile.mp4" type="video/mp4" />
          </video>
          <div className="hero-shade" />
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">{content.hero.eyebrow}</p>
            <h1 id="hero-title">{content.hero.title}</h1>
            <p className="hero-support">{content.hero.supporting}</p>
            <a className="hero-link" href="#live-demo">
              {content.hero.cta} <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-index" aria-hidden="true">
            <span>01</span>
            <span>{content.hero.index}</span>
          </div>
        </section>

        <section className="demo-section" id="live-demo" aria-labelledby="demo-title">
          <div className="section-heading demo-heading">
            <div>
              <p className="eyebrow">{content.demo.section.eyebrow}</p>
              <h2 id="demo-title">{content.demo.section.title}</h2>
            </div>
            <p>{content.demo.section.supporting}</p>
          </div>
          <OperatorDemo content={content.demo} />
          <p className="demo-caption">{content.demo.section.caption}</p>
        </section>

        <section className="principles-section" aria-labelledby="principles-title">
          <div className="principles-intro">
            <p className="eyebrow light">{content.principles.eyebrow}</p>
            <h2 id="principles-title">{content.principles.title}</h2>
          </div>
          <div className="principles-grid">
            {content.principles.items.map((principle) => (
              <article key={principle.number} className="principle">
                <span>{principle.number}</span>
                <h3>{principle.title}</h3>
                <p>{principle.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="knowledge-section" aria-labelledby="knowledge-title">
          <div className="knowledge-label">
            <p className="eyebrow">{content.knowledge.eyebrow}</p>
            <span className="knowledge-rule" aria-hidden="true" />
          </div>
          <div className="knowledge-statement">
            <h2 id="knowledge-title">{content.knowledge.title}</h2>
            <p>{content.knowledge.statement}</p>
          </div>
        </section>

        <section className="roles-section" id="roles" aria-labelledby="roles-title">
          <div className="section-heading roles-heading">
            <div>
              <p className="eyebrow">{content.roles.eyebrow}</p>
              <h2 id="roles-title">{content.roles.title}</h2>
            </div>
            <p>{content.roles.supporting}</p>
          </div>
          <div className="role-list">
            {content.roles.items.map((role) => (
              <article className="role-row" key={role.number}>
                <span>{role.number}</span>
                <h3>{role.title}</h3>
                <p>{role.copy}</p>
                <i aria-hidden="true">↗</i>
              </article>
            ))}
          </div>
        </section>

        <section className="start-section" id="start" aria-labelledby="start-title">
          <div className="start-top">
            <p className="eyebrow light">{content.start.eyebrow}</p>
            <span>unda.ai</span>
          </div>
          <div className="start-copy">
            <h2 id="start-title">{content.start.title}</h2>
            <p>{content.start.supporting}</p>
            <a
              className="start-cta"
              href={`mailto:hello@unda.ai?subject=${encodeURIComponent(content.start.cta)}`}
            >
              {content.start.cta} <span aria-hidden="true">↗</span>
            </a>
          </div>
          <footer className="site-footer">
            <span>{content.footer.rights}</span>
            <a href="mailto:hello@unda.ai">hello@unda.ai</a>
            <span>{content.footer.credential}</span>
          </footer>
        </section>
      </main>
    </>
  );
}
