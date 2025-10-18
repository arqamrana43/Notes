import { FileText, Folder, MoreVertical, Clock } from "lucide-react";
import { Note } from "@/types/note";
import { Button } from "@/components/ui/button";
import { formatDistanceToNow } from "date-fns";

interface NoteCardProps {
  note: Note;
  children?: Note[];
  onClick: () => void;
}

export const NoteCard = ({ note, children, onClick }: NoteCardProps) => {
  const getPreview = (content: string) => {
    const tmp = document.createElement("div");
    tmp.innerHTML = content;
    
    // Extract tasks
    const taskElements = tmp.querySelectorAll('li[data-type="taskItem"]');
    const tasks: string[] = [];
    taskElements.forEach((task) => {
      const text = task.textContent || "";
      if (text && tasks.length < 3) tasks.push(text);
    });
    
    // Extract first image
    const img = tmp.querySelector("img");
    const imageSrc = img?.getAttribute("src") || null;
    
    // Get text preview
    const text = tmp.textContent || tmp.innerText || "";
    const textPreview = text.substring(0, 150);
    
    return { textPreview, tasks, imageSrc };
  };

  const preview = note.isFolder ? null : getPreview(note.content);

  return (
    <div
      onClick={onClick}
      className="bg-card hover:bg-card/80 hover-glow border border-border rounded-lg p-4 cursor-pointer animate-smooth"
    >
      <div className="flex items-start gap-3">
        {note.isFolder ? (
          <Folder className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
        ) : (
          <FileText className="h-5 w-5 text-muted-foreground mt-1 flex-shrink-0" />
        )}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-lg text-foreground mb-1 truncate">
            {note.title || "Untitled"}
          </h3>
          {preview && (
            <div className="space-y-2 mb-2">
              {preview.textPreview && (
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {preview.textPreview}
                </p>
              )}
              {preview.tasks && preview.tasks.length > 0 && (
                <div className="space-y-1">
                  {preview.tasks.map((task, index) => (
                    <div key={index} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <div className="w-3 h-3 border border-muted-foreground rounded-sm flex-shrink-0" />
                      <span className="truncate">{task}</span>
                    </div>
                  ))}
                </div>
              )}
              {preview.imageSrc && (
                <img
                  src={preview.imageSrc}
                  alt="Preview"
                  className="w-full h-24 object-cover rounded mt-2"
                />
              )}
            </div>
          )}
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>
              Updated {formatDistanceToNow(note.updatedAt, { addSuffix: true })}
            </span>
          </div>
        </div>
      </div>

      {note.isFolder && children && children.length > 0 && (
        <div className="mt-3 pt-3 border-t border-border space-y-1">
          {children.slice(0, 2).map((child) => (
            <div key={child.id} className="flex items-center gap-2 text-sm">
              <FileText className="h-3 w-3 text-muted-foreground" />
              <span className="text-muted-foreground truncate">{child.title}</span>
            </div>
          ))}
          {children.length > 2 && (
            <p className="text-xs text-muted-foreground">+{children.length - 2} more</p>
          )}
        </div>
      )}
    </div>
  );
};
