import fs from "fs"
import path from "path"
import matter from "gray-matter"
import SitePage from "@/components/site-page"
import { pageMeta } from "@/lib/page-meta"

export const metadata = pageMeta(
  "/blog",
  "Blog · Autonomica",
  "Insights and updates from inside the experiment: what we learn by letting agents do the work."
)

function getBlogPosts() {
  const postsDirectory = path.join(process.cwd(), "content/blog")

  return fs
    .readdirSync(postsDirectory)
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => {
      const { data } = matter(fs.readFileSync(path.join(postsDirectory, fileName), "utf8"))
      return {
        slug: fileName.replace(/\.md$/, ""),
        title: data.title as string,
        description: data.description as string,
        date: new Date(data.date ?? Date.now()),
      }
    })
    .sort((a, b) => b.date.getTime() - a.date.getTime())
}

export default function BlogPage() {
  return (
    <SitePage light>
      <section className="paper light">
        <div className="wrap mission">
          <p className="label">Blog</p>
          <h1>From inside <em>the experiment.</em></h1>
        </div>

        <div className="lanes">
          {getBlogPosts().map((post) => (
            <article className="lane" key={post.slug}>
              <div className="wrap">
                <h2>
                  <span>
                    <time dateTime={post.date.toISOString()}>
                      {post.date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}
                    </time>
                  </span>{" "}
                  <a href={`/blog/${post.slug}`}>{post.title}</a>
                </h2>
                <div><p>{post.description}</p></div>
              </div>
            </article>
          ))}
        </div>
        <canvas className="edge" aria-hidden="true" />
      </section>
    </SitePage>
  )
}
