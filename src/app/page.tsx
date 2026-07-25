import { OperatorDemo } from "./operator-demo";

const principles = [
  {
    number: "01",
    title: "It understood the situation.",
    copy: "Intent, urgency and the meaning behind the message.",
  },
  {
    number: "02",
    title: "It found the relevant knowledge.",
    copy: "The right policy, not a generic answer.",
  },
  {
    number: "03",
    title: "It used the existing tools.",
    copy: "Orders, delivery, inventory, payments and CRM.",
  },
  {
    number: "04",
    title: "It completed the work.",
    copy: "The process moved to a resolved state.",
  },
] as const;

const roles = [
  {
    number: "01",
    title: "From inbound request to proposal",
    copy: "Qualify, assemble context and move each opportunity forward.",
  },
  {
    number: "02",
    title: "Documents and decisions",
    copy: "Prepare the material people need to review and decide.",
  },
  {
    number: "03",
    title: "Orders and suppliers",
    copy: "Keep follow-ups, exceptions and handoffs moving.",
  },
  {
    number: "04",
    title: "Financial operations",
    copy: "Monitor recurring activity and surface what needs attention.",
  },
  {
    number: "05",
    title: "A role specific to your business",
    copy: "Any concrete, repeatable job built around your rules and tools.",
  },
] as const;

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="unda.ai home">
          unda<span>.ai</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#live-demo">Live demo</a>
          <a href="#roles">Operators</a>
          <a className="header-cta" href="#start">
            Start with the work <span aria-hidden="true">↗</span>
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
            <p className="eyebrow hero-eyebrow">AI OPERATORS FOR REAL WORK</p>
            <h1 id="hero-title">Chaos, made operational.</h1>
            <p className="hero-support">
              Turn scattered knowledge, rules and tools into an operator that
              gets the work done.
            </p>
            <a className="hero-link" href="#live-demo">
              See an operator at work <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-index" aria-hidden="true">
            <span>01</span>
            <span>unda.ai / operator platform</span>
          </div>
        </section>

        <section className="demo-section" id="live-demo" aria-labelledby="demo-title">
          <div className="section-heading demo-heading">
            <div>
              <p className="eyebrow">02 — LIVE OPERATOR DEMO</p>
              <h2 id="demo-title">One complaint. An entire business behind the answer.</h2>
            </div>
            <p>
              One angry message. Several disconnected systems. One operator that
              brings the whole case to resolution.
            </p>
          </div>
          <OperatorDemo />
          <p className="demo-caption">
            Interactive demonstration · Financial, CRM and courier actions are
            simulated in this demo environment.
          </p>
        </section>

        <section className="principles-section" aria-labelledby="principles-title">
          <div className="principles-intro">
            <p className="eyebrow light">03 — WHAT JUST HAPPENED</p>
            <h2 id="principles-title">Not a scripted response. A working operator.</h2>
          </div>
          <div className="principles-grid">
            {principles.map((principle) => (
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
            <p className="eyebrow">04 — THE KNOWLEDGE ALREADY EXISTS</p>
            <span className="knowledge-rule" aria-hidden="true" />
          </div>
          <div className="knowledge-statement">
            <h2 id="knowledge-title">თქვენი შემდეგი ოპერატორი უკვე არსებობს.</h2>
            <p lang="ka">
              ის თქვენი ბიზნესის ცოდნაში, წესებსა და ინსტრუმენტებშია გაფანტული.
              unda.ai ამ ყველაფერს თქვენზე მორგებულ AI ოპერატორად აერთიანებს,
              რომელიც რუტინას იბარებს და ახალი შესაძლებლობებისთვის სივრცეს ქმნის.
            </p>
            <p className="translation">
              Your next operator is already there — scattered across your
              knowledge, rules and tools. unda.ai brings it together.
            </p>
          </div>
        </section>

        <section className="roles-section" id="roles" aria-labelledby="roles-title">
          <div className="section-heading roles-heading">
            <div>
              <p className="eyebrow">05 — YOUR OPERATOR WILL BE DIFFERENT</p>
              <h2 id="roles-title">Customer resolution is only one example.</h2>
            </div>
            <p>
              Your operator is shaped around the recurring work, knowledge and
              systems that already make your business yours.
            </p>
          </div>
          <div className="role-list">
            {roles.map((role) => (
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
            <p className="eyebrow light">06 — START WITH THE WORK</p>
            <span>unda.ai</span>
          </div>
          <div className="start-copy">
            <h2 id="start-title">
              You don’t need to know what kind of AI operator you need.
            </h2>
            <p>
              Start with the work you no longer want to do every day. Show us
              where it starts, what it touches and what “done” looks like.
            </p>
            <a
              className="start-cta"
              href="mailto:hello@unda.ai?subject=The%20work%20we%20want%20to%20hand%20over"
            >
              Show us the work <span aria-hidden="true">↗</span>
            </a>
          </div>
          <footer className="site-footer">
            <span>© 2026 unda.ai</span>
            <a href="mailto:hello@unda.ai">hello@unda.ai</a>
            <span>Created at The Asylum.</span>
          </footer>
        </section>
      </main>
    </>
  );
}
