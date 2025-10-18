import { useState, useEffect } from "react";
import { Note } from "@/types/note";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatDistanceToNow } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { RichTextEditor } from "./RichTextEditor";
import { TableOfContents } from "./TableOfContents";
interface NoteEditorProps {
  note: Note;
  onUpdate: (noteId: string, updates: Partial<Note>) => void;
}
export const NoteEditor = ({
  note,
  onUpdate
}: NoteEditorProps) => {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const {
    toast
  } = useToast();
  useEffect(() => {
    setTitle(note.title);
    setContent(note.content);
  }, [note.id, note.title, note.content]);
  useEffect(() => {
    const timer = setTimeout(() => {
      if (title !== note.title || content !== note.content) {
        handleSave();
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, [title, content]);
  const handleSave = () => {
    onUpdate(note.id, {
      title,
      content,
      updatedAt: new Date()
    });
  };

  // Extract text from HTML for word count
  const getTextContent = (html: string) => {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
  };
  const wordCount = getTextContent(content).split(/\s+/).filter(Boolean).length;
  return <div className="flex-1 flex h-[calc(100vh-3.5rem)]">
      <TableOfContents content={content} note={note} onUpdate={onUpdate} />
      <div className="flex-1 flex flex-col">

        <div className="flex-1 overflow-y-auto bg-editor">
          <div className="max-w-4xl mx-auto px-6 py-8">
            <Input value={title} onChange={e => setTitle(e.target.value)} placeholder="Untitled" className="text-4xl border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 px-0 mb-2" />

            

            <RichTextEditor content={content} onChange={setContent} />
          </div>
        </div>
      </div>
    </div>;
};