import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import gfm from "remark-gfm";

const postsDirectory = path.join(process.cwd(), "content/blog");

export interface BlogPost {
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const fileNames = fs.readdirSync(postsDirectory).filter(fn => fn.endsWith(".md"));
  const allPostsData = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.md$/, "");
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    console.log(`Processing ${fileName} (${fileContents.length} bytes)`);
    try {
      const matterResult = matter(fileContents);
      return {
        slug,
        ...(matterResult.data as { title: string; date: string; excerpt: string; category: string; image: string }),
        content: matterResult.content,
      };
    } catch (e) {
      console.error(`Failed to parse ${fileName}:`, e);
      return null;
    }
  }).filter(Boolean) as unknown as BlogPost[];

  return allPostsData.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const matterResult = matter(fileContents);

  const processedContent = await remark()
    .use(gfm)
    .use(html)
    .process(matterResult.content);
  
  const contentHtml = processedContent.toString();

  return {
    slug,
    ...(matterResult.data as { title: string; date: string; excerpt: string; category: string; image: string }),
    content: contentHtml,
  };
}
