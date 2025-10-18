import { FileText, Folder, ChevronRight, ChevronDown } from "lucide-react";
import { Note } from "@/types/note";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface NoteSidebarProps {
  notes: Note[];
  selectedNoteId: string | null;
  onSelectNote: (noteId: string) => void;
}

export const NoteSidebar = ({ notes, selectedNoteId, onSelectNote }: NoteSidebarProps) => {
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(
    new Set(["pathology"])
  );

  const toggleFolder = (folderId: string) => {
    setExpandedFolders((prev) => {
      const next = new Set(prev);
      if (next.has(folderId)) {
        next.delete(folderId);
      } else {
        next.add(folderId);
      }
      return next;
    });
  };

  const buildTree = (notes: Note[]): Map<string | null, Note[]> => {
    const tree = new Map<string | null, Note[]>();
    notes.forEach((note) => {
      const parent = note.parentId;
      if (!tree.has(parent)) {
        tree.set(parent, []);
      }
      tree.get(parent)!.push(note);
    });
    return tree;
  };

  const tree = buildTree(notes);

  const renderNoteTree = (parentId: string | null, level: number = 0): JSX.Element[] => {
    const children = tree.get(parentId) || [];
    return children.map((note) => {
      const hasChildren = tree.has(note.id);
      const isExpanded = expandedFolders.has(note.id);
      const isSelected = selectedNoteId === note.id;

      return (
        <div key={note.id}>
          <Button
            variant="ghost"
            className={cn(
              "w-full justify-start gap-2 hover:bg-sidebar-accent text-sidebar-foreground",
              isSelected && "bg-sidebar-accent text-sidebar-accent-foreground",
              level > 0 && "pl-" + (4 + level * 4)
            )}
            style={{ paddingLeft: `${0.75 + level * 1}rem` }}
            onClick={() => {
              if (note.isFolder) {
                toggleFolder(note.id);
              }
              onSelectNote(note.id);
            }}
          >
            {note.isFolder && hasChildren && (
              <span onClick={(e) => {
                e.stopPropagation();
                toggleFolder(note.id);
              }}>
                {isExpanded ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </span>
            )}
            {note.isFolder ? (
              <Folder className="h-4 w-4 text-primary" />
            ) : (
              <FileText className="h-4 w-4 text-muted-foreground" />
            )}
            <span className="truncate flex-1 text-left text-sm">{note.title}</span>
          </Button>

          {note.isFolder && isExpanded && hasChildren && (
            <div className="mt-1">{renderNoteTree(note.id, level + 1)}</div>
          )}
        </div>
      );
    });
  };

  return (
    <aside className="hidden md:flex flex-col w-64 border-r border-sidebar-border bg-sidebar h-[calc(100vh-3.5rem)] overflow-y-auto">
      <div className="p-4 border-b border-sidebar-border">
        <h2 className="font-semibold text-sidebar-foreground">All Notes</h2>
      </div>
      <div className="flex-1 p-2">{renderNoteTree(null)}</div>
    </aside>
  );
};
