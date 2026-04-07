import React, { useState } from "react";
import { Link } from "react-router-dom";
import TextRotator from "../components/TextRotator";
import styles from "./Home.module.css";

/* Each word paired with its brand color class */
const ROTATOR_WORDS = [
  { word: "dream big", cls: styles.rotatorRed },
  { word: "work hard", cls: styles.rotatorNavy },
  { word: "lead with courage", cls: styles.rotatorBlue },
  { word: "serve their community", cls: styles.rotatorGreen },
  { word: "believe in America's story", cls: styles.rotatorRed },
];

function ColorRotator() {
  const [idx, setIdx] = React.useState(0);
  const [animKey, setAnimKey] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => {
      setIdx((i) => (i + 1) % ROTATOR_WORDS.length);
      setAnimKey((k) => k + 1);
    }, 2500);
    return () => clearInterval(t);
  }, []);
  const { word, cls } = ROTATOR_WORDS[idx];
  return (
    <span
      key={animKey}
      className={`${styles.rotatorSpan} ${styles.rotatorAnimate} ${cls}`}
    >
      {word}
    </span>
  );
}

function AccordionItem({ title, children, icon, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={`${styles.accItem} ${open ? styles.accOpen : ""}`}>
      <button
        className={styles.accTrigger}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className={styles.accTriggerLeft}>
          <span className={styles.accIconBox}>{icon}</span>
          <span className={styles.accTitle}>{title}</span>
        </span>
        <svg
          className={styles.accChevron}
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <polyline points="5 8 10 13 15 8" />
        </svg>
      </button>
      <div className={styles.accBody}>
        <div className={styles.accInner}>{children}</div>
      </div>
    </div>
  );
}

const IconInfo = () => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    width="18"
    height="18"
  >
    <circle cx="10" cy="10" r="8" />
    <line x1="10" y1="6" x2="10" y2="10.5" />
    <circle cx="10" cy="13.5" r=".9" fill="currentColor" stroke="none" />
  </svg>
);
const IconBulb = () => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    width="18"
    height="18"
  >
    <circle cx="10" cy="8" r="4.5" />
    <path d="M7 13.5 Q10 17.5 13 13.5" />
  </svg>
);
const IconSeed = () => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    width="18"
    height="18"
  >
    <path d="M10 3v6M6.5 6.5Q10 3 13.5 6.5" />
    <path d="M5 13.5Q10 17 15 13.5" />
    <line x1="10" y1="9" x2="10" y2="13.5" />
  </svg>
);
const IconPin = () => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    width="18"
    height="18"
  >
    <path d="M10 2a5 5 0 0 1 5 5c0 3.5-5 11-5 11S5 10.5 5 7a5 5 0 0 1 5-5z" />
    <circle cx="10" cy="7" r="1.8" />
  </svg>
);

export default function Home() {
  return (
    <div className={styles.page}>
      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroLeft}>
          <span className={styles.heroEyebrow}>
            Raising powerful citizens starts at home
          </span>
          <h1 className={styles.heroH1}>
            Inspiring the next generation to
            <span className={styles.heroRotator}>
              <ColorRotator />
            </span>
          </h1>
          <div className={styles.heroBody}>
            <p>
              Every day as parents shape their children, they are shaping the
              future of our communities, our country, and our democracy.
            </p>
            <p>
              Civic Seeds USA creates educational resources, programs, and
              family engagement tools that help parents grow powerful citizens
              by translating civic values into everyday parenting practices.
            </p>
            <p>
              Civic Seeds' curricula, workshops, and resources cultivate
              children with strong character and family values, who have the
              tools and desire to help their communities and our country
              flourish.
            </p>
            <p>
              Together we can help families grow the next generation of
              thoughtful, powerful citizens who have the caring, the courage,
              and the knowledge to make a difference.
            </p>
          </div>
          <div className={styles.heroActions}>
            <Link to="/frameworks" className={styles.btnPrimary}>
              Explore the Frameworks
            </Link>
            <Link to="/schedule-services" className={styles.btnOutline}>
              Book a Workshop
            </Link>
          </div>
        </div>

        <div className={styles.heroRight}>
          <img
            src="/images/home.webp"
            alt="Civic Seeds founders"
            className={styles.heroImg}
          />
          <div className={styles.heroGradient} />
          <div className={styles.heroAccentCircle} />
          <div className={styles.heroBottomBar} />
        </div>
      </section>

      {/* ── WAVE ── */}
      <div className={styles.waveDown} aria-hidden="true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
        >
          <path d="M1000 100C500 100 500 4 0 4V0h1000v100Z" fill="#0050A0" />
        </svg>
      </div>

      {/* ── WHY THIS MATTERS ── */}
      <section className={styles.whySection}>
        <div className={styles.whyInner}>
          {/* Left: premium stacked image with green footer bar */}
          <div className={styles.whyImageStack}>
            <div className={styles.whyImagePrimary}>
              <img
                src="/images/pillars.jpeg"
                alt="Children at civic landmark with fists raised"
              />
            </div>
            <div className={styles.whyImageAccent}>
              <span className={styles.whyImageAccentDot} />
              <span className={styles.whyImageAccentText}>
                Building the next generation
              </span>
            </div>
          </div>

          {/* Right: heading + accordions */}
          <div className={styles.whyContent}>
            <span
              className={styles.sectionEyebrow}
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              Why it matters
            </span>
            <h2 className={styles.sectionTitleWhite}>
              The Problem,
              <br />
              The Insight,
              <br />
              The Solution
            </h2>
            <div className={styles.accordionStack}>
              <AccordionItem
                defaultOpen
                title="The Problem"
                icon={<IconInfo />}
              >
                There is so much division among us and it's increasing. We have
                lower trust in our institutions, and we're seeing a decline in
                civic knowledge — the understanding of how and why our
                government works.
              </AccordionItem>

              <AccordionItem title="The Insight" icon={<IconBulb />}>
                Research shows that skills like responsibility, empathy, and
                critical thinking are developed early through relationships with
                caregivers. Many parents care deeply about raising thoughtful,
                responsible kids — but don't have simple, practical tools to do
                that intentionally. We expect strong civic participation later
                in life, but we're not building those skills where they begin:
                in families.
              </AccordionItem>

              <AccordionItem title="The Solution" icon={<IconSeed />}>
                Civic Seeds connects everyday parenting with civic development
                through practical frameworks — simple, 15-minute activities
                families do together. Not abstract ideas, but real practices
                woven into daily life. That's how busy families strengthen
                communities from the ground up.
              </AccordionItem>

              <AccordionItem
                title="Civic Seeds is for you if…"
                icon={<IconPin />}
              >
                <p>
                  The tools taught in Power Parenting and Parents in Action help
                  make your life easier in the home and in your community.
                </p>
                <ul className={styles.accList}>
                  <li>
                    You're feeling overwhelmed or unsure in your parenting
                  </li>
                  <li>
                    You're struggling with your kids' behavior, screens, or
                    motivation
                  </li>
                  <li>
                    You feel disconnected from your kids or your community
                  </li>
                  <li>
                    You want to make a difference, but don't know where to start
                  </li>
                  <li>You just want to raise good humans</li>
                </ul>
                <p className={styles.accNote}>
                  This isn't about doing more — it's about doing what matters.
                  It helps you feel calmer and more connected, teach values that
                  last, and raise children ready to lead, love, and contribute.
                </p>
              </AccordionItem>
            </div>
          </div>
        </div>
      </section>

      {/* ── WAVE OUT ── */}
      <div className={styles.waveOut} aria-hidden="true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
        >
          <path d="M1000 100C500 100 500 4 0 4V0h1000v100Z" fill="#0050A0" />
        </svg>
      </div>

      {/* ── FRAMEWORKS ── */}
      <section className={styles.frameworksSection}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionEyebrow}>The frameworks</span>
          <h2 className={styles.sectionTitleDark}>Three tools. One mission.</h2>
          <p className={styles.sectionSub}>
            Our work centers around three practical frameworks designed to help
            families connect everyday parenting with civic learning.
          </p>
        </div>

        <div className={styles.fwGrid}>
          {/* UNIT Framework */}
          <div className={styles.fwCard}>
            <div className={styles.fwCardImageWrap}>
              <img
                src="/images/gardening.jpg"
                alt="Family gardening together"
                className={styles.fwCardImage}
              />
            </div>
            <div className={styles.fwCardBody}>
              <span className={`${styles.fwPill} ${styles.fwPillBlue}`}>
                Framework
              </span>
              <h3 className={styles.fwCardTitle}>The UNIT Framework</h3>
              <p className={styles.fwCardText}>
                Families are the first place children experience cooperation,
                shared responsibility, and the pursuit of the common good and
                common goals.
              </p>
              <p className={styles.fwCardText}>
                The UNIT Framework shows how family life connects to broader
                communities and civic participation. UNIT invites families to
                see themselves not as separate from the world around them, but
                as active participants in it — growing power together, from home
                to community to country.
              </p>
              <div className={styles.fwDivider}>
                <span className={styles.fwDividerDot} />
              </div>
              <div className={styles.fwDots}>
                {[
                  "Home to community to country",
                  "Active participants in the world",
                  "Growing power together",
                ].map((d) => (
                  <span key={d} className={styles.fwDot}>
                    <span className={styles.fwDotBullet} />
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Power Parenting */}
          <div className={`${styles.fwCard} ${styles.fwCardFeatured}`}>
            <div
              className={styles.fwCardImageWrap}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#001450",
              }}
            >
              <img
                src="/cslogo_revised.png"
                alt="Civic Seeds"
                style={{
                  width: "130px",
                  objectFit: "contain",
                  padding: "1rem",
                }}
              />
            </div>
            <div className={styles.fwCardBody}>
              <span className={`${styles.fwPill} ${styles.fwPillRed}`}>
                Core program
              </span>
              <h3 className={styles.fwCardTitle}>Power Parenting</h3>
              <p className={styles.fwCardText}>
                Power Parenting focuses on 12 strategies within 4 pillars that
                help children develop the skills and character needed to be
                thoughtful, powerful citizens.
              </p>
              <p className={styles.fwCardText}>
                The Power Parenting Pillars balance inner development with outer
                engagement. There are 3 strategies under each pillar — each one
                builds both personal strength and civic readiness, forming a
                practical foundation for wellbeing at home and meaningful
                participation in our democracy.
              </p>
              <div className={styles.fwDivider}>
                <span className={styles.fwDividerDot} />
              </div>
              <div className={styles.fwDots}>
                {[
                  "Character & Core Values",
                  "Thinking Skills & Understanding the World",
                  "Connection, Communication & Relationships",
                  "Capability, Accountability & Leadership",
                ].map((d) => (
                  <span key={d} className={styles.fwDot}>
                    <span className={styles.fwDotBullet} />
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Parents in Action */}
          <div className={styles.fwCard}>
            <div className={styles.fwCardImageWrap}>
              <img
                src="/images/capital.jpg"
                alt="Family at the Capitol"
                className={styles.fwCardImage}
              />
            </div>
            <div className={styles.fwCardBody}>
              <span className={`${styles.fwPill} ${styles.fwPillGreen}`}>
                In action
              </span>
              <h3 className={styles.fwCardTitle}>Parents in Action</h3>
              <p className={styles.fwCardText}>
                Parents in Action helps families turn their values into
                meaningful community involvement, showing children that even
                small actions can strengthen their communities.
              </p>
              <p className={styles.fwCardText}>
                Parents in Action teaches how power works in our country, what
                policies affect our children the most, how we can make a
                difference, and why and how to connect with each other in
                community. The world is hard and we are tired — but we do have
                time to take small actions that add up to a big difference.
              </p>
              <div className={styles.fwDivider}>
                <span className={styles.fwDividerDot} />
              </div>
              <div className={styles.fwDots}>
                {[
                  "How power works in our country",
                  "Policies that affect children most",
                  "Small actions that add up",
                ].map((d) => (
                  <span key={d} className={styles.fwDot}>
                    <span className={styles.fwDotBullet} />
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className={styles.fwQuote}>
          <img
            src="/cslogo_revised.png"
            alt="Civic Seeds"
            className={styles.fwQuoteLogo}
          />
          <p className={styles.fwQuoteText}>
            Power Parenting and Parents in Action are two halves of one circle.
            What begins in the heart of the home ripples outward into the heart
            of the community. And the lessons children learn through teamwork,
            community service, and advocacy circle back home, reinforcing their
            sense of purpose and belonging.
          </p>
        </div>
      </section>

      {/* ── WAVE ── */}
      <div className={styles.waveDown} aria-hidden="true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
        >
          <path d="M1000 100C500 100 500 4 0 4V0h1000v100Z" fill="#0050A0" />
        </svg>
      </div>

      {/* ── WORK WITH DEITRA ── */}
      <section className={styles.deitraSection}>
        <div className={styles.deitraInner}>
          <div className={styles.deitraMeta}>
            <span
              className={styles.sectionEyebrow}
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              Work with Deitra
            </span>
            <h2 className={styles.sectionTitleWhite}>
              Workshops &amp;
              <br />
              Speaking
            </h2>
            <p className={styles.deitraBody}>
              Interactive workshops and presentations designed for parents,
              educators, faith communities, civic organizations, and anyone
              invested in the youth.
            </p>
            <Link to="/schedule-services" className={styles.btnWhite}>
              Invite Deitra to Speak
            </Link>
          </div>

          <div className={styles.deitraCards}>
            <div className={styles.deitraRow}>
              <div className={styles.deitraImgWrap}>
                <img
                  src="/images/nurse.JPG"
                  alt="Deitra in community"
                  className={styles.deitraImg}
                />
              </div>
              <div className={styles.deitraTopics}>
                <p className={styles.deitraTopicLabel}>Speaking topics</p>
                <ul className={styles.deitraList}>
                  <li>Power Parenting: Raising Kids Ready for Democracy</li>
                  <li>
                    Parents in Action: Turning Family Values into Civic
                    Engagement
                  </li>
                  <li>The UNIT Framework for Families and Communities</li>
                </ul>
              </div>
            </div>

            <div className={styles.deitraRow}>
              <div className={styles.deitraImgWrap}>
                <img
                  src="/images/present.JPG"
                  alt="Deitra presenting"
                  className={styles.deitraImg}
                />
              </div>
              <div className={styles.deitraTopics}>
                <p className={styles.deitraTopicLabel}>Workshop topics</p>
                <ul className={styles.deitraList}>
                  <li>
                    Quarter Hour of Power: Civic Learning in Everyday Life
                  </li>
                  <li>
                    Choosing Your Family Values: Creating Standards, Rules, and
                    Traditions that Match Them
                  </li>
                </ul>
                <p className={styles.deitraNote}>
                  These sessions provide practical strategies participants can
                  start using immediately.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WAVE OUT ── */}
      <div className={styles.waveOut} aria-hidden="true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
        >
          <path d="M1000 100C500 100 500 4 0 4V0h1000v100Z" fill="#0050A0" />
        </svg>
      </div>

      {/* ── NOTE FROM DEITRA ── */}
      <section className={styles.noteSection}>
        <div className={styles.noteCard}>
          <div className={styles.noteQuoteMark}>"</div>
          <div>
            <h2 className={styles.noteTitle}>A Note from Deitra</h2>
            <p className={styles.noteText}>
              As a community health nurse, family and community policy analyst,
              educator, and parent of four children, I've spent years thinking
              about what helps families and communities thrive.
            </p>
            <p className={styles.noteText}>
              I believe parents have more influence than they realize. The
              everyday conversations, decisions, and values we share with our
              children shape not only their futures, but the future of our
              communities.
            </p>
            <p className={styles.noteText}>
              Civic Seeds was created to help parents recognize that power and
              to offer practical ways to nurture the next generation of
              thoughtful, engaged citizens.
            </p>
          </div>
        </div>
      </section>

      {/* ── RESOURCES ── */}
      <section className={styles.resourcesSection}>
        <div className={styles.resourcesLeft}>
          <span className={styles.sectionEyebrow}>Resources for families</span>
          <h2 className={styles.sectionTitleDark}>
            Tools to
            <br />
            grow together
          </h2>
          <p className={styles.sectionSub}>
            Explore tools designed to help families grow together while raising
            engaged citizens.
          </p>
          <p className={styles.resourcesLabel}>Available for pre-order:</p>
          <ul className={styles.resourcesList}>
            {[
              "Parenting guidebook",
              "Family workbooks and activities",
              "Children's books",
            ].map((r) => (
              <li key={r} className={styles.resourceItem}>
                <span className={styles.resourceCheck}>✓</span>
                {r}
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            className={styles.btnPrimary}
            style={{ marginTop: "2rem", display: "inline-flex" }}
          >
            Interested in pre-order
          </Link>
        </div>
        <div className={styles.resourcesRight}>
          <img
            src="/images/farm.jpg"
            alt="Family at farm"
            className={styles.resourcesImg}
          />
        </div>
      </section>

      {/* ── WAVE ── */}
      <div className={styles.waveDown} aria-hidden="true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
        >
          <path d="M1000 100C500 100 500 4 0 4V0h1000v100Z" fill="#001450" />
        </svg>
      </div>

      {/* ── STAY CONNECTED ── */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaInner}>
          <img
            src="/cslogo_revised.png"
            alt="Civic Seeds logo"
            className={styles.ctaLogo}
          />
          <div>
            <h2 className={styles.ctaTitle}>Stay Connected</h2>
            <p className={styles.ctaBody}>
              Join our community of parents, educators, and community leaders
              exploring how family life shapes civic life. Sign up for insights,
              family activities, and ideas you can use right away.
            </p>
            <form
              className={styles.ctaForm}
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Your email address"
                className={styles.ctaInput}
              />
              <button type="submit" className={styles.ctaBtn}>
                Sign up
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
