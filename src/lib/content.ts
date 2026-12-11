import { SITE } from "@/consts"
import { getCollection, type CollectionEntry } from "astro:content"
import { isSubpost } from "@/lib/utils"

export const pageTitle = (title: string) => `${title} | ${SITE.title}`

export async function getPosts(): Promise<CollectionEntry<"blog">[]> {
  const posts = await getCollection("blog", ({ data }) => !data.draft)
  return posts
    .filter((post) => !isSubpost(post.id))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
}

export async function getSubposts(): Promise<
  Map<string, CollectionEntry<"blog">[]>
> {
  const posts = await getCollection(
    "blog",
    ({ id, data }) => !data.draft && id.split("/").length === 2,
  )
  posts.sort(
    (a, b) =>
      (a.data.order ?? Infinity) - (b.data.order ?? Infinity) ||
      a.data.date.getTime() - b.data.date.getTime(),
  )
  return Map.groupBy(posts, (post) => post.id.split("/")[0])
}

export async function getPostLinks() {
  return (await getPosts()).map(({ id, data }) => ({
    title: data.title,
    href: `/posts/${id}/`,
    description: data.description,
    date: data.date,
    image: data.image,
  }))
}

export async function getNotes() {
  const notes = await getCollection("notes", ({ data }) => !data.draft)
  return notes.sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
}

export async function getNoteLinks() {
  return (await getNotes()).map(({ id, data }) => ({
    title: data.title,
    href: `/notes/${id}/`,
    description: data.description,
    date: data.date,
  }))
}
