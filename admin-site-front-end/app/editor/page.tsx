"use client"
import { Editor } from "@/components/editor/Editor";


export default function EditorPage () {

    const handleSavePost = () => {
        alert("Post salvo com sucesso!")
    }

    return (
        <section>
            <Editor
                mode="create"
                onSave={() => handleSavePost}
            />
        </section>
    )
    
}