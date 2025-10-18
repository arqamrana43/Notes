import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import { Table } from "@tiptap/extension-table";
import { TableRow } from "@tiptap/extension-table-row";
import { TableCell } from "@tiptap/extension-table-cell";
import { TableHeader } from "@tiptap/extension-table-header";
import { TextStyle } from "@tiptap/extension-text-style";
import { Color } from "@tiptap/extension-color";
import { Highlight } from "@tiptap/extension-highlight";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import TaskList from "@tiptap/extension-task-list";
import TaskItem from "@tiptap/extension-task-item";
import Subscript from "@tiptap/extension-subscript";
import Superscript from "@tiptap/extension-superscript";
import { Button } from "@/components/ui/button";
import { FloatingToolbar } from "./FloatingToolbar";
import { Bold, Italic, Strikethrough, Code, List, ListOrdered, Quote, Table as TableIcon, Image as ImageIcon, Heading1, Heading2, Undo, Redo, Underline as UnderlineIcon, ListTodo } from "lucide-react";
import { useEffect } from "react";
interface RichTextEditorProps {
  content: string;
  onChange: (content: string) => void;
}
export const RichTextEditor = ({
  content,
  onChange
}: RichTextEditorProps) => {
  const editor = useEditor({
    extensions: [StarterKit.configure({
      heading: {
        levels: [1, 2, 3, 4]
      }
    }), Image.configure({
      inline: true,
      allowBase64: true
    }), Table.configure({
      resizable: true
    }), TableRow, TableHeader, TableCell, TextStyle, Color, Highlight.configure({
      multicolor: true
    }), Underline, Link.configure({
      openOnClick: false
    }), TaskList, TaskItem.configure({
      nested: true
    }), Subscript, Superscript],
    content: content,
    editorProps: {
      attributes: {
        class: "prose prose-invert max-w-none focus:outline-none min-h-[600px] px-0"
      },
      handlePaste: (view, event) => {
        const items = event.clipboardData?.items;
        if (items) {
          for (let i = 0; i < items.length; i++) {
            if (items[i].type.indexOf("image") !== -1) {
              const file = items[i].getAsFile();
              if (file) {
                const reader = new FileReader();
                reader.onload = e => {
                  const base64 = e.target?.result as string;
                  editor?.chain().focus().setImage({
                    src: base64
                  }).run();
                };
                reader.readAsDataURL(file);
                return true;
              }
            }
          }
        }
        return false;
      },
      handleDrop: (view, event, slice, moved) => {
        if (event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0]) {
          const file = event.dataTransfer.files[0];
          if (file.type.indexOf("image") !== -1) {
            const reader = new FileReader();
            reader.onload = e => {
              const base64 = e.target?.result as string;
              const {
                schema
              } = view.state;
              const coordinates = view.posAtCoords({
                left: event.clientX,
                top: event.clientY
              });
              const node = schema.nodes.image.create({
                src: base64
              });
              const transaction = view.state.tr.insert(coordinates?.pos || 0, node);
              view.dispatch(transaction);
            };
            reader.readAsDataURL(file);
            return true;
          }
        }
        return false;
      }
    },
    onUpdate: ({
      editor
    }) => {
      onChange(editor.getHTML());
    }
  });
  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content);
    }
  }, [content, editor]);
  if (!editor) {
    return null;
  }
  const addImage = () => {
    const url = window.prompt("Enter image URL:");
    if (url) {
      editor.chain().focus().setImage({
        src: url
      }).run();
    }
  };
  const insertTable = () => {
    editor.chain().focus().insertTable({
      rows: 3,
      cols: 3,
      withHeaderRow: true
    }).run();
  };
  return <div className="flex flex-col gap-4">
      {editor && <FloatingToolbar editor={editor} />}
      

      <EditorContent editor={editor} className="tiptap-editor" />

      <style>{`
        .tiptap-editor {
          width: 100%;
        }
        
        .tiptap-editor .ProseMirror {
          min-height: 600px;
          outline: none;
        }
        
        .tiptap-editor .ProseMirror > * + * {
          margin-top: 0.75em;
        }
        
        .tiptap-editor h1 {
          font-size: 2em;
          font-weight: 600;
          line-height: 1.2;
        }
        
        .tiptap-editor h2 {
          font-size: 1.5em;
          font-weight: 600;
          line-height: 1.3;
        }
        
        .tiptap-editor h3 {
          font-size: 1.25em;
          font-weight: 600;
          line-height: 1.4;
        }
        
        .tiptap-editor h4 {
          font-size: 1.1em;
          font-weight: 600;
          line-height: 1.5;
        }
        
        .tiptap-editor ul,
        .tiptap-editor ol {
          padding-left: 1.5rem;
        }
        
        .tiptap-editor ul {
          list-style-type: disc;
        }
        
        .tiptap-editor ol {
          list-style-type: decimal;
        }
        
        .tiptap-editor blockquote {
          border-left: 3px solid hsl(var(--primary));
          padding-left: 1rem;
          font-style: italic;
          color: hsl(var(--muted-foreground));
        }
        
        .tiptap-editor code {
          background-color: hsl(var(--muted));
          padding: 0.2em 0.4em;
          border-radius: 0.25rem;
          font-size: 0.9em;
          font-family: monospace;
        }
        
        .tiptap-editor pre {
          background-color: hsl(var(--muted));
          padding: 1rem;
          border-radius: 0.5rem;
          overflow-x: auto;
        }
        
        .tiptap-editor pre code {
          background: none;
          padding: 0;
        }
        
        .tiptap-editor img {
          max-width: 100%;
          height: auto;
          border-radius: 0.5rem;
          cursor: pointer;
        }
        
        .tiptap-editor table {
          border-collapse: collapse;
          width: 100%;
          margin: 1rem 0;
        }
        
        .tiptap-editor table td,
        .tiptap-editor table th {
          border: 1px solid hsl(var(--border));
          padding: 0.5rem;
          text-align: left;
        }
        
        .tiptap-editor table th {
          background-color: hsl(var(--muted));
          font-weight: 600;
        }
        
        .tiptap-editor table tr:nth-child(even) {
          background-color: hsl(0 0% 6%);
        }
        
        .tiptap-editor [data-active="true"] {
          background-color: hsl(var(--accent));
          color: hsl(var(--accent-foreground));
        }

        .tiptap-editor mark {
          border-radius: 0.25rem;
          padding: 0.1em 0.2em;
        }

        .tiptap-editor a {
          color: hsl(var(--primary));
          text-decoration: underline;
          cursor: pointer;
        }

        .tiptap-editor ul[data-type="taskList"] {
          list-style: none;
          padding-left: 0;
        }

        .tiptap-editor ul[data-type="taskList"] li {
          display: flex;
          align-items: flex-start;
          gap: 0.5rem;
        }

        .tiptap-editor ul[data-type="taskList"] li input[type="checkbox"] {
          margin-top: 0.3em;
          cursor: pointer;
        }
      `}</style>
    </div>;
};