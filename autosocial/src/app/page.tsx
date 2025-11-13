import styles from "./page.module.css";
import { contentPackage } from "../data/contentPackage";

export default function Home() {
  const pkg = contentPackage;

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.badge}>AutoSocial Creator</div>
        <h1>{pkg.contentIdea.headline}</h1>
        <p>{pkg.contentIdea.hook}</p>
        <div className={styles.meta}>
          <div>
            <span className={styles.metaLabel}>Brand</span>
            <span>{pkg.brand.name}</span>
          </div>
          <div>
            <span className={styles.metaLabel}>Publish</span>
            <span>
              {pkg.scheduling.recommendedPostDate} ·{" "}
              {pkg.scheduling.recommendedPostTime} ({pkg.scheduling.timezone})
            </span>
          </div>
          <div>
            <span className={styles.metaLabel}>Campaign</span>
            <span>{pkg.analytics.utm.campaign}</span>
          </div>
        </div>
      </header>

      <section className={styles.grid}>
        <article className={styles.card}>
          <h2>Idea Blueprint</h2>
          <p>{pkg.contentIdea.description}</p>
          <ul className={styles.list}>
            {pkg.contentIdea.keyPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>

        <article className={styles.card}>
          <h2>Poster Spec</h2>
          <div className={styles.specRow}>
            <span className={styles.specLabel}>Format</span>
            <span>{pkg.posterSpec.format}</span>
          </div>
          <div className={styles.specRow}>
            <span className={styles.specLabel}>Dimensions</span>
            <span>{pkg.posterSpec.dimensions}</span>
          </div>
          <div className={styles.specRow}>
            <span className={styles.specLabel}>Palette</span>
            <div className={styles.swatches}>
              {pkg.posterSpec.colorPalette.map((color) => (
                <span
                  key={color}
                  className={styles.swatch}
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>
          <p className={styles.detail}>{pkg.posterSpec.layout}</p>
          <p className={styles.detail}>{pkg.posterSpec.imagery}</p>
          <ul className={styles.list}>
            {pkg.posterSpec.callsToAction.map((cta) => (
              <li key={cta}>{cta}</li>
            ))}
          </ul>
        </article>

        <article className={styles.card}>
          <h2>Scheduling</h2>
          <p>{pkg.scheduling.cadence}</p>
          <p className={styles.detail}>{pkg.scheduling.notes}</p>
        </article>

        <article className={styles.card}>
          <h2>Analytics Tags</h2>
          <div className={styles.specRow}>
            <span className={styles.specLabel}>UTM</span>
            <code className={styles.code}>
              source={pkg.analytics.utm.source}&amp;medium=
              {pkg.analytics.utm.medium}&amp;campaign=
              {pkg.analytics.utm.campaign}&amp;content=
              {pkg.analytics.utm.content}
            </code>
          </div>
          <div className={styles.tagGroup}>
            {pkg.analytics.tags.map((tag) => (
              <span key={tag} className={styles.tag}>
                {tag}
              </span>
            ))}
          </div>
          <ul className={styles.list}>
            {pkg.analytics.kpis.map((kpi) => (
              <li key={kpi}>{kpi}</li>
            ))}
          </ul>
        </article>

        <article className={styles.cardWide}>
          <h2>Platform Payloads</h2>
          <div className={styles.platforms}>
            {Object.entries(pkg.platformPayloads).map(([platform, payload]) => (
              <div key={platform} className={styles.platformCard}>
                <div className={styles.platformHeader}>{platform}</div>
                <p className={styles.platformCaption}>{payload.caption}</p>
                <div className={styles.hashList}>
                  {payload.hashtags.map((hashtag) => (
                    <span key={hashtag}>{hashtag}</span>
                  ))}
                </div>
                <p className={styles.detail}>{payload.mediaRequirements}</p>
                <p className={styles.detailStrong}>CTA: {payload.cta}</p>
                {"carouselSlides" in payload ? (
                  <div className={styles.extra}>
                    <h3>Carousel Slides</h3>
                    <ul className={styles.list}>
                      {payload.carouselSlides.map((slide) => (
                        <li key={slide.title}>
                          <strong>{slide.title}:</strong> {slide.copy}
                        </li>
                      ))}
                    </ul>
                    <h3>Story Prompts</h3>
                    <ul className={styles.list}>
                      {payload.storyPrompts?.map((prompt) => (
                        <li key={prompt}>{prompt}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className={styles.jsonSection}>
        <h2>Automation Payload</h2>
        <pre className={styles.codeBlock}>
          {JSON.stringify(pkg, null, 2)}
        </pre>
      </section>
    </main>
  );
}
