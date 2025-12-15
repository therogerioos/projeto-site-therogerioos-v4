import { Editor } from "@/components/editor/Editor"

export default function EditorEditPage({ params }: { params: { slug: string } }) {

  return (
    <Editor
      mode="edit"
      slug={params.slug}
      onSave={() => alert("Post atualizado!")}
    />
  )
}
