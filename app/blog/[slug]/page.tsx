import fs from "fs"
import path from "path"
import matter from "gray-matter"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { remark } from "remark"
import html from "remark-html"
import remarkGfm from "remark-gfm"
import SitePage from "@/components/site-page"

async function getBlogPost(slug: string) {
  const postsDirectory = path.join(process.cwd(), "content/blog")
  const fullPath = path.join(postsDirectory, `${slug}.md`)

  if (!fs.existsSync(fullPath)) {
    return null
  }

  const fileContents = fs.readFileSync(fullPath, "utf8")
  const { data, content } = matter(fileContents)

  const processedContent = await remark()
    .use(html, { sanitize: false })
    .use(remarkGfm)
    // the title is already the page heading
    .process(content.replace(/^\s*# .*/, ""))

  const contentHtml = processedContent.toString()
  const date = data.date ? new Date(data.date).toISOString() : new Date().toISOString()

  return {
    slug,
    ...(data as {
      title: string
      description: string
      date: string
      author: string
      image: string
      tags: string[]
    }),
    date,
    contentHtml,
  }
}

export async function generateStaticParams() {
  const postsDirectory = path.join(process.cwd(), "content/blog")

  if (!fs.existsSync(postsDirectory)) {
    return []
  }

  const fileNames = fs.readdirSync(postsDirectory)

  return fileNames
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => ({
      slug: fileName.replace(/\.md$/, ""),
    }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await getBlogPost(slug)

  if (!post) {
    return {
      title: "Page not found · Autonomica",
      description: "The requested blog post could not be found.",
    }
  }

  return {
    title: `${post.title} · Autonomica`,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: `${post.title} · Autonomica`,
      description: post.description,
      url: `https://autonomica.xyz/blog/${post.slug}`,
      siteName: "Autonomica",
      images: [
        {
          url: post.image || "https://autonomica.xyz/og-image.jpg",
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
      locale: "en_US",
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} · Autonomica`,
      description: post.description,
      creator: "@AutonomicaAI",
      images: [post.image || "https://autonomica.xyz/og-image.jpg"],
    },
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getBlogPost(slug)

  if (!post) {
    notFound()
  }

  const postJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Organization", name: post.author || "Autonomica" },
    publisher: { "@id": "https://autonomica.xyz/#organization" },
    mainEntityOfPage: `https://autonomica.xyz/blog/${post.slug}`,
    image: post.image || "https://autonomica.xyz/og-image.jpg",
  }

  return (
    <SitePage light>
      <section className="paper light">
        <article className="wrap mission post">
          <p className="label">
            <a href="/blog">Blog</a> ·{" "}
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
                timeZone: "UTC",
              })}
            </time>
          </p>
          <h1>{post.title}</h1>
          <p>{post.description}</p>
          {/* renders trusted local markdown files */}
          <div className="prose" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(postJsonLd) }}
          />
        </article>
        <canvas className="edge" aria-hidden="true" />
      </section>
    </SitePage>
  )
}
