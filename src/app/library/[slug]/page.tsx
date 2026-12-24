import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import articles from "@/lib/articles.json";
import { practice, SITE_URL } from "@/lib/site";
import JsonLd from "@/components/JsonLd";

type Props = { params: Promise<{ slug: string }> };
const published = "2026-12-23";
const link = "font-medium text-teal underline decoration-teal/30 underline-offset-4 hover:decoration-teal";

export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

async function guide({ params }: Props) {
  const { slug } = await params;
  const article = articles.find(a => a.slug === slug);
  if (!article) notFound();
  return { ...article, url: SITE_URL + "/library/" + slug, image: "/guides/" + slug + ".png" };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { seo: title, description, url, image, alt } = await guide(props);
  const images = [{ url: SITE_URL + image, width: 1320, height: 410, alt }];
  return {
    title, description, alternates: { canonical: url },
    openGraph: { type: "article", siteName: practice.name, title, description, url, images, publishedTime: published },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function Article(props: Props) {
  const a = await guide(props);
  const organization = { "@type": "Organization", name: practice.name, url: SITE_URL };
  const related = articles[(articles.findIndex(x => x.slug === a.slug) + 1) % articles.length];
  return <article className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
    <JsonLd data={{
      "@context": "https://schema.org", "@type": "Article",
      headline: a.title, description: a.description, mainEntityOfPage: a.url,
      author: organization, publisher: organization, image: SITE_URL + a.image,
      datePublished: published, inLanguage: "en-US", citation: a.sources.map(s => s.url)
    }} />
    <Link href="/library" className={link}>← Medical library</Link>
    <h1 className="mb-4 mt-6 text-balance text-3xl font-bold leading-tight text-teal-dark sm:text-5xl">{a.title}</h1>
    <p className="text-sm leading-6 text-slate-600">{practice.name} · <time dateTime={published}>December 23, 2026</time><br />
      Reviewed by <Link className={link} href="/about">Jianxun Zhou, MD, PhD, QME</Link>
    </p>
    <Image unoptimized loading="eager" src={a.image} width={1320} height={410} alt={a.alt} className="my-7 w-full rounded-xl" />
    <div className="space-y-5 text-lg leading-8 text-slate-800">
      {a.paragraphs.map((text,i) => <p key={i}>{text}</p>)}
    </div>
    <aside className="my-8 rounded-xl bg-teal-light/60 p-6">
      <p className="font-semibold text-teal-dark">EMG appointments in Lincoln and Vacaville, California</p>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3">
        <a className="rounded-md bg-teal px-4 py-3 font-semibold text-white hover:bg-teal-dark" href={practice.phoneHref}>Call {practice.phone}</a>
        <Link className={link} href="/contact">Office directions</Link>
        <Link className={link} href="/referrals">Refer a patient</Link>
      </div>
    </aside>
    <h2 className="text-xl font-bold">Sources</h2>
    <ul className="mt-2 space-y-2">{a.sources.map(s => <li key={s.url}><a className={link} href={s.url}>{s.label}</a></li>)}</ul>
    <p className="mt-8 border-t border-slate-200 pt-5">Read next · <Link className={link} href={"/library/" + related.slug}>{related.title}</Link></p>
  </article>;
}
