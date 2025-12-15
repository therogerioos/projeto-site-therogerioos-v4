export default function toEmbedUrl(url: string): string {
  // youtu.be/<id>
  if (url.includes("youtu.be")) {
    const id = url.split("/").pop()?.split("?")[0];
    return `https://www.youtube.com/embed/${id}`;
  }

  // youtube.com/watch?v=<id>
  if (url.includes("watch?v=")) {
    const id = url.split("v=")[1]?.split("&")[0];
    return `https://www.youtube.com/embed/${id}`;
  }

  return url;
}