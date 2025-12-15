import { Db, ObjectId } from "mongodb";

export async function generateUniqueSlug(
  title: string,
  db: Db,
  id?: string // o id é opcional
) {
  const baseSlug = title
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

  let slug = baseSlug;
  let counter = 1;

  while (
    await db.collection("posts").findOne({
      slug,
      ...(id ? { _id: { $ne: new ObjectId(id) } } : {}) // IGNORA o próprio documento
    })
  ) {
    slug = `${baseSlug}-${counter}`;
    counter++;
  }

  return slug;
}

