import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { Container } from "@/components/ui/section";
import { products } from "@/config/products";
import { articles } from "@/content/blog";
import { formatArticleDate } from "@/lib/blog";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Blog : assurance, prévoyance, épargne et retraite",
  description:
    "Conseils et décryptages sur la mutuelle, la prévoyance, l'assurance emprunteur, l'assurance-vie et le PER, par Enzo Voiland, conseiller en assurances et patrimoine.",
  path: "/blog",
});

export default function BlogIndexPage() {
  return (
    <section aria-labelledby="blog-title" className="pb-16 pt-32 sm:pt-36 lg:pt-40">
      <Container className="max-w-4xl">
        <Breadcrumbs items={[{ name: "Blog", href: "/blog" }]} />
        <h1
          id="blog-title"
          className="mt-6 text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl"
        >
          Blog
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          Décryptages et conseils pratiques sur la protection de vos revenus, votre santé, vos
          crédits et la préparation de votre retraite.
        </p>

        <ul className="mt-10 grid gap-5">
          {articles.map((a) => (
            <li key={a.slug}>
              <article className="glass glass-strong rounded-[28px] p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-coral-ink">
                  {products[a.product].universe} ·{" "}
                  <time dateTime={a.publishedAt}>{formatArticleDate(a.publishedAt)}</time>
                </p>
                <h2 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-ink sm:text-2xl">
                  <Link href={`/blog/${a.slug}`} className="hover:underline underline-offset-4">
                    {a.title}
                  </Link>
                </h2>
                <p className="mt-3 leading-relaxed text-muted">{a.description}</p>
                <Link
                  href={`/blog/${a.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink"
                  aria-label={`Lire l'article : ${a.title}`}
                >
                  Lire l&apos;article <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
