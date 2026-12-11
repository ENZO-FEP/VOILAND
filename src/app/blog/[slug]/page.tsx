import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { faqJsonLd, JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/section";
import { products } from "@/config/products";
import { siteConfig } from "@/config/site";
import { articles, getArticle, type Article } from "@/content/blog";
import type { ArticleBlock } from "@/content/blog/types";
import { formatArticleDate, readingMinutes } from "@/lib/blog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  const path = `/blog/${a.slug}`;
  const title = a.seoTitle ?? a.title;
  return {
    title,
    description: a.description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description: a.description,
      url: path,
      type: "article",
      publishedTime: a.publishedAt,
      modifiedTime: a.updatedAt ?? a.publishedAt,
      authors: [siteConfig.advisor.name],
    },
  };
}

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "p":
      return <p>{block.text}</p>;
    case "ul":
      return (
        <ul>
          {block.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="list-decimal">
          {block.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ol>
      );
    case "note":
      return (
        <aside className="my-6 rounded-2xl bg-peach-2/60 p-5 ring-1 ring-coral/20">
          {block.title ? <p className="font-semibold text-ink">{block.title}</p> : null}
          <p className="mt-1">{block.text}</p>
        </aside>
      );
  }
}

function articleTexts(a: Article) {
  return [
    a.intro,
    ...a.sections.flatMap((s) =>
      s.blocks.flatMap((b) => ("text" in b ? [b.text] : b.items)),
    ),
  ];
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();

  const product = products[a.product];
  const path = `/blog/${a.slug}`;
  const url = `${siteConfig.url}${path}`;
  const { advisor, regulatory } = siteConfig;

  return (
    <section aria-labelledby="article-title" className="pb-16 pt-32 sm:pt-36 lg:pt-40">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: a.title,
          description: a.description,
          datePublished: a.publishedAt,
          dateModified: a.updatedAt ?? a.publishedAt,
          mainEntityOfPage: url,
          url,
          inLanguage: "fr-FR",
          author: {
            "@type": "Person",
            name: advisor.name,
            jobTitle: advisor.role,
            url: siteConfig.url,
          },
          publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
        }}
      />
      {a.faq?.length ? <JsonLd data={faqJsonLd(a.faq)} /> : null}

      <Container className="max-w-3xl">
        <Breadcrumbs
          items={[
            { name: "Blog", href: "/blog" },
            { name: a.title, href: path },
          ]}
        />
        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.14em] text-coral-ink">
          {product.universe} · <time dateTime={a.publishedAt}>{formatArticleDate(a.publishedAt)}</time>
          {a.updatedAt ? (
            <>
              {" "}· mis à jour le{" "}
              <time dateTime={a.updatedAt}>{formatArticleDate(a.updatedAt)}</time>
            </>
          ) : null}{" "}
          · {readingMinutes(articleTexts(a))} min de lecture
        </p>
        <h1
          id="article-title"
          className="mt-4 text-[2.1rem] font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-5xl"
        >
          {a.title}
        </h1>
        <p className="mt-4 text-sm text-muted">
          Par <span className="font-medium text-ink">{advisor.name}</span>, {advisor.role.toLowerCase()}
          {regulatory.orias ? ` — ORIAS n° ${regulatory.orias}` : ""}
        </p>

        <article className="glass glass-strong prose-legal mt-8 rounded-[32px] p-6 sm:p-10">
          <p className="text-lg">{a.intro}</p>
          {a.clientCases?.length ? (
            <aside
              aria-label="Économies réalisées par nos clients"
              className="my-8 rounded-3xl bg-ink p-6 text-white sm:p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-peach">
                Ce qu&apos;ont économisé nos clients
              </p>
              <div className="mt-4 grid gap-6 sm:grid-cols-[repeat(auto-fit,minmax(14rem,1fr))]">
                {a.clientCases.map((c) => (
                  <div key={c.name + c.profile}>
                    <p className="text-5xl font-semibold tracking-[-0.03em] text-[#8ee3c2] sm:text-6xl">
                      {c.saving}
                    </p>
                    <p className="mt-2 text-lg font-semibold text-white">
                      {c.name}, {c.profile}
                    </p>
                    <p className="mt-1 text-sm text-white/75">{c.detail}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-xs leading-relaxed text-white/60">
                Économie constatée sur un dossier réel accompagné par le cabinet, à garanties
                équivalentes, publiée avec l&apos;accord de la personne concernée. Chaque situation
                est différente : votre économie peut être inférieure.
              </p>
            </aside>
          ) : null}
          {a.sections.map((s) => (
            <div key={s.title}>
              <h2>{s.title}</h2>
              {s.blocks.map((b, i) => (
                <Block key={i} block={b} />
              ))}
            </div>
          ))}

          {a.faq?.length ? (
            <>
              <h2>Questions fréquentes</h2>
              {a.faq.map((f) => (
                <div key={f.question}>
                  <h3>{f.question}</h3>
                  <p>{f.answer}</p>
                </div>
              ))}
            </>
          ) : null}

          {a.sources?.length ? (
            <>
              <h3>Sources</h3>
              <ul>
                {a.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} rel="noopener" target="_blank">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          ) : null}

          <p className="mt-8 text-sm">
            Article d&apos;information générale, qui ne constitue pas un conseil personnalisé. Les
            règles citées sont celles en vigueur à la date de publication.
          </p>
        </article>

        <div className="glass glass-strong mt-8 rounded-[28px] p-6 sm:p-8">
          <p className="text-lg font-semibold text-ink">{product.title}</p>
          <p className="mt-2 text-muted">{product.hook}</p>
          <Link href={product.href} className="btn btn-primary mt-5">
            <span className="relative z-10">{product.cta}</span>
            <ArrowRight className="relative z-10 h-4 w-4" aria-hidden />
          </Link>
        </div>

        <p className="mt-8">
          <Link href="/blog" className="text-sm font-medium text-ink underline-offset-4 hover:underline">
            ← Tous les articles
          </Link>
        </p>
      </Container>
    </section>
  );
}
