import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { getEditorialPhoto } from "@/lib/editorialPhotoLibrary";
import { getEditorialGallery } from "@/lib/editorialGallery";
import { getLearnArticle, learnArticles } from "@/lib/learnArticles";
import { getLearnArticleDepth } from "@/lib/learnArticleDepth";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return learnArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getLearnArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: "/learn/" + article.slug },
    openGraph: {
      type: "article",
      ...(article.originalVisuals ? { images: [{ url: article.originalVisuals.social, width: 1200, height: 630, alt: article.originalVisuals.hero.alt }] } : {}),
      title: article.title,
      description: article.description,
    },
    ...(article.originalVisuals ? { twitter: { card: "summary_large_image", title: article.title, description: article.description, images: [article.originalVisuals.social] } } : {}),
  };
}

export default async function LearnArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getLearnArticle(slug);
  if (!article) notFound();
  const coverPhoto = article.originalVisuals ? undefined : article.photo ?? getEditorialPhoto(article.slug);
  const depth = getLearnArticleDepth(article.slug);
  const galleryPhotos = article.originalVisuals ? undefined : article.gallery ?? getEditorialGallery(article.slug);

  const related = (article.related || [])
    .map((relatedSlug) => learnArticles.find((candidate) => candidate.slug === relatedSlug))
    .filter(Boolean);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    ...(article.originalVisuals ? { image: "https://smallspaceplanner.com" + article.originalVisuals.hero.src } : {}),
    description: article.description,
    datePublished: article.updated,
    dateModified: article.updated,
    author: {
      "@type": "Organization",
      name: "Small Space Planner Editorial Team",
      url: "https://smallspaceplanner.com/editorial-policy",
    },
    publisher: {
      "@type": "Organization",
      name: "Small Space Planner",
      url: "https://smallspaceplanner.com",
    },
    mainEntityOfPage: "https://smallspaceplanner.com/learn/" + article.slug,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <article className="learn-article">
        <header className="container learn-article-hero">
          <div className="breadcrumb"><Link href="/">Home</Link> / <Link href="/learn">Learn</Link> / {article.category}</div>
          <span className="eyebrow">{article.category}</span>
          <h1>{article.title}</h1>
          <p className="lede">{article.intro}</p>
          <div className="article-byline">
            <span>By Small Space Planner Editorial Team</span>
            <span>{article.readTime} read</span>
            <span>Updated {article.updated}</span>
          </div>
        </header>

        <div className="container learn-article-layout">
          <div className="prose learn-prose">
            <section className="quick-answer">
              <span>QUICK ANSWER</span>
              <p>{article.quickAnswer}</p>
            </section>

            {article.originalVisuals ? (
              <figure style={{ margin: "1.5rem 0 2rem" }}>
                <Image src={article.originalVisuals.hero.src} alt={article.originalVisuals.hero.alt} width={1200} height={800} sizes="(max-width: 900px) 100vw, 760px" priority style={{ width: "100%", height: "auto", borderRadius: "16px" }} />
                <figcaption>{article.originalVisuals.hero.caption}</figcaption>
              </figure>
            ) : null}
            {coverPhoto ? (
              <figure style={{ margin: "1.5rem 0 2rem" }}>
                {/* Pexels CDN: photograph is licensed for commercial editorial use. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={coverPhoto.src} srcSet={coverPhoto.src.startsWith("https://images.pexels.com/") ? `${coverPhoto.src.replace(/&w=\d+/, "")}&w=640 640w, ${coverPhoto.src.replace(/&w=\d+/, "")}&w=1000 1000w, ${coverPhoto.src.replace(/&w=\d+/, "")}&w=1200 1200w` : undefined} sizes="(max-width: 900px) 100vw, 760px" alt={coverPhoto.alt} width={coverPhoto.src.startsWith("/") ? 825 : 1200} height={coverPhoto.src.startsWith("/") ? 1100 : 800} loading="eager" decoding="async" style={{ display: "block", width: "100%", height: "auto", borderRadius: "16px", objectFit: "cover", maxHeight: "560px" }} />
                <figcaption style={{ fontSize: "0.9rem", opacity: 0.8, marginTop: "0.65rem" }}>
                  {coverPhoto.caption} Photo: <a href={coverPhoto.source} target="_blank" rel="noopener noreferrer">{coverPhoto.credit}</a>.
                </figcaption>
              </figure>
            ) : null}

            <section className="article-outline">
              <strong>In this guide</strong>
              <ol>
                {article.sections.map((section) => (
                  <li key={section.heading}><a href={"#" + section.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}>{section.heading}</a></li>
                ))}
              </ol>
            </section>

            {depth ? (
              <section className="learn-decision-lab">
                <span className="micro-label">DECISION LAB</span>
                <h2>Test the advice against your actual space</h2>
                <p>{depth.purpose}</p>
                <div className="learn-decision-grid">
                  <div>
                    <strong>Measure first</strong>
                    <ul>{depth.measureFirst.map((item) => <li key={item}>{item}</li>)}</ul>
                  </div>
                  <div>
                    <strong>Worked example</strong>
                    <p>{depth.workedExample}</p>
                  </div>
                </div>
                <div className="learn-decision-rule">
                  <div><span>Decision rule</span><p>{depth.decisionRule}</p></div>
                  <div><span>Avoid</span><p>{depth.avoid}</p></div>
                </div>
              </section>
            ) : null}

            <AdSlot />

            {article.sections.map((section, sectionIndex) => {
              const id = section.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
              return (
                <div key={section.heading}>
                <section id={id}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {section.bullets ? <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul> : null}
                </section>
                {sectionIndex === 2 && article.illustration ? (
                  <figure style={{ margin: "2.25rem 0" }}>
                    <Image src={article.illustration.src} alt={article.illustration.alt} width={960} height={520} style={{ display: "block", width: "100%", height: "auto", borderRadius: "16px" }} />
                    <figcaption style={{ fontSize: "0.9rem", opacity: 0.8, marginTop: "0.65rem" }}>{article.illustration.caption}</figcaption>
                  </figure>
                ) : null}
                {article.originalVisuals?.diagrams.filter((item) => item.afterSection === sectionIndex).map((item) => (
                  <figure key={item.src} style={{ margin: "2.25rem 0" }}>
                    <Image src={item.src} alt={item.alt} width={1200} height={800} sizes="(max-width: 900px) 100vw, 760px" style={{ width: "100%", height: "auto", borderRadius: "16px" }} />
                    <figcaption>{item.caption}</figcaption>
                  </figure>
                ))}
                {galleryPhotos?.filter((item) => item.afterSection === sectionIndex).map((item) => (
                  <figure key={item.src + sectionIndex} style={{ margin: "2.25rem 0" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.src} srcSet={item.src.startsWith("https://images.pexels.com/") ? `${item.src.replace(/&w=\d+/, "")}&w=480 480w, ${item.src.replace(/&w=\d+/, "")}&w=800 800w, ${item.src.replace(/&w=\d+/, "")}&w=1100 1100w` : undefined} sizes="(max-width: 900px) 100vw, 760px" alt={item.alt} width={item.src.endsWith("/detail.webp") ? 1200 : item.src.startsWith("/") ? 800 : 1000} height={item.src.endsWith("/detail.webp") ? 800 : item.src.startsWith("/") ? 1100 : 650} loading="lazy" decoding="async" style={{ width: "100%", height: "auto", maxHeight: "620px", borderRadius: "16px", display: "block", objectFit: "cover" }} />
                    <figcaption style={{ fontSize: "0.9rem", opacity: 0.8, marginTop: "0.65rem" }}>{item.caption} Photo: <a href={item.source} target="_blank" rel="noopener noreferrer">{item.credit}</a>.</figcaption>
                  </figure>
                ))}
                </div>
              );
            })}

            {article.checklist ? (
              <section className="article-checklist">
                <span>CHECKLIST</span>
                <h2>Before you finish</h2>
                <ul>{article.checklist.map((item) => <li key={item}>{item}</li>)}</ul>
              </section>
            ) : null}

            <section className="method-note">
              <span>HOW THIS GUIDE WAS BUILT</span>
              <p>
                Small Space Planner combines measured furniture footprints, circulation-first planning and practical renter constraints.
                Numerical product dimensions should always be checked against the exact manufacturer model, your lease and your building conditions.
              </p>
              <Link href="/editorial-policy">Read our editorial and research policy →</Link>
            </section>

            {article.sources?.length ? (
              <section className="article-sources">
                <h2>Sources & further reading</h2>
                <p>For safety, building-system or health-related points, we prefer primary public-agency guidance.</p>
                <ul>
                  {article.sources.map((source) => (
                    <li key={source.url}>
                      <a href={source.url} target="_blank" rel="noopener noreferrer">{source.label} ↗</a>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <div className="planner-cta">
              <div>
                <div className="kicker">TRY YOUR OWN ROOM</div>
                <h3>Turn the advice into a measured starting plan.</h3>
                <p>Enter your dimensions, bed choice and priorities in the free studio planner.</p>
              </div>
              <Link className="button primary" href="/studio-apartment-planner">Open planner</Link>
            </div>

            {related.length ? (
              <section>
                <h2>Keep learning</h2>
                <div className="grid related-grid">
                  {related.map((item) => item ? (
                    <Link href={"/learn/" + item.slug} className="card" key={item.slug}>
                      <div className="kicker">{item.category}</div>
                      <h3>{item.title}</h3>
                    </Link>
                  ) : null)}
                </div>
              </section>
            ) : null}
          </div>

          <aside className="sidebar learn-sidebar">
            <div className="sidebar-box">
              <strong>Use this as a decision guide</strong>
              Measure your own apartment before buying furniture. Product instructions, lease terms and local building requirements take priority over generic planning advice.
            </div>
            <div className="sidebar-box">
              <strong>Free tools</strong>
              <Link href="/studio-apartment-planner">Studio planner →</Link>
              <Link href="/tools/sofa-fit-calculator">Sofa fit calculator →</Link>
              <Link href="/tools/furniture-clearance-calculator">Clearance calculator →</Link>
            </div>
            <AdSlot />
          </aside>
        </div>
      </article>
    </>
  );
}
