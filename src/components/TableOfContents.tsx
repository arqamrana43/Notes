import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight, List, Paperclip, Search, CheckSquare, ChevronLeft, Plus, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Note, Task } from "@/types/note";
import { Checkbox } from "@/components/ui/checkbox";

interface TOCItem {
  id: string;
  text: string;
  level: number;
}

interface TableOfContentsProps {
  content: string;
  note: Note;
  onUpdate: (noteId: string, updates: Partial<Note>) => void;
}

type TabType = "content" | "tasks" | "attachments" | "search";

export const TableOfContents = ({ content, note, onUpdate }: TableOfContentsProps) => {
  const [items, setItems] = useState<TOCItem[]>([]);
  const [activeTab, setActiveTab] = useState<TabType>("content");
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [newTaskText, setNewTaskText] = useState("");
  const [attachments, setAttachments] = useState<string[]>([]);

  useEffect(() => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(content, "text/html");
    
    // Extract headings
    const headings = doc.querySelectorAll("h1, h2, h3, h4");
    const tocItems: TOCItem[] = [];
    headings.forEach((heading, index) => {
      const level = parseInt(heading.tagName.substring(1));
      tocItems.push({
        id: `heading-${index}`,
        text: heading.textContent || "",
        level: level,
      });
    });
    setItems(tocItems);
    
    // Extract images for attachments
    const images = doc.querySelectorAll("img");
    const imageSrcs: string[] = [];
    images.forEach((img) => {
      const src = img.getAttribute("src");
      if (src) imageSrcs.push(src);
    });
    setAttachments(imageSrcs);
  }, [content]);

  const addTask = () => {
    if (!newTaskText.trim()) return;
    const tasks = note.tasks || [];
    const newTask: Task = {
      id: `task-${Date.now()}`,
      text: newTaskText,
      completed: false,
    };
    onUpdate(note.id, { tasks: [...tasks, newTask] });
    setNewTaskText("");
  };

  const toggleTask = (taskId: string) => {
    const tasks = note.tasks || [];
    const updatedTasks = tasks.map((task) =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    );
    onUpdate(note.id, { tasks: updatedTasks });
  };

  const deleteTask = (taskId: string) => {
    const tasks = note.tasks || [];
    const updatedTasks = tasks.filter((task) => task.id !== taskId);
    onUpdate(note.id, { tasks: updatedTasks });
  };

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  if (isCollapsed) {
    return (
      <div className="w-12 border-r border-border bg-sidebar-background flex-shrink-0 flex items-start p-2">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={() => setIsCollapsed(false)}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    );
  }

  // Search in full content, not just headings
  const getTextContent = (html: string) => {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
  };

  const searchMatches = searchTerm
    ? getTextContent(content).toLowerCase().includes(searchTerm.toLowerCase())
    : false;

  const filteredItems = items.filter((item) =>
    item.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-80 border-r border-border bg-sidebar-background flex-shrink-0 overflow-y-auto">
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className={cn("h-8 w-8", activeTab === "content" && "bg-accent")}
              onClick={() => setActiveTab("content")}
            >
              <List className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={cn("h-8 w-8", activeTab === "tasks" && "bg-accent")}
              onClick={() => setActiveTab("tasks")}
            >
              <CheckSquare className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={cn("h-8 w-8", activeTab === "attachments" && "bg-accent")}
              onClick={() => setActiveTab("attachments")}
            >
              <Paperclip className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={cn("h-8 w-8", activeTab === "search" && "bg-accent")}
              onClick={() => setActiveTab("search")}
            >
              <Search className="h-4 w-4" />
            </Button>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => setIsCollapsed(true)}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
        </div>

        <div className="space-y-1">
          {activeTab === "content" && (
            <>
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                Table of Contents
              </h3>
              {items.length > 0 ? (
                items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToHeading(item.id)}
                    className="w-full text-left px-2 py-1.5 text-sm text-sidebar-foreground hover:bg-sidebar-accent rounded-md transition-colors flex items-center gap-2"
                    style={{ paddingLeft: `${(item.level - 1) * 1 + 0.5}rem` }}
                  >
                    <ChevronRight className="h-3 w-3 flex-shrink-0" />
                    <span className="truncate">{item.text}</span>
                  </button>
                ))
              ) : (
                <p className="text-sm text-muted-foreground px-2">
                  No headings found. Add headings to see them here.
                </p>
              )}
            </>
          )}

          {activeTab === "tasks" && (
            <>
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                Tasks
              </h3>
              <div className="space-y-2 mb-4">
                <div className="flex gap-2">
                  <Input
                    type="text"
                    placeholder="Add a new task..."
                    value={newTaskText}
                    onChange={(e) => setNewTaskText(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && addTask()}
                    className="text-sm"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={addTask}
                    className="flex-shrink-0"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              {note.tasks && note.tasks.length > 0 ? (
                <div className="space-y-2">
                  {note.tasks.map((task) => (
                    <div
                      key={task.id}
                      className="flex items-center gap-2 px-2 py-1.5 hover:bg-sidebar-accent rounded-md group"
                    >
                      <Checkbox
                        checked={task.completed}
                        onCheckedChange={() => toggleTask(task.id)}
                        className="flex-shrink-0"
                      />
                      <span
                        className={cn(
                          "text-sm flex-1",
                          task.completed && "line-through text-muted-foreground"
                        )}
                      >
                        {task.text}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 opacity-0 group-hover:opacity-100"
                        onClick={() => deleteTask(task.id)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground px-2">
                  No tasks yet. Add your first task above.
                </p>
              )}
            </>
          )}

          {activeTab === "attachments" && (
            <>
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                Attachments
              </h3>
              {attachments.length > 0 ? (
                <div className="space-y-2">
                  {attachments.map((src, index) => (
                    <div
                      key={index}
                      className="p-2 hover:bg-sidebar-accent rounded-md cursor-pointer"
                    >
                      <img
                        src={src}
                        alt={`Attachment ${index + 1}`}
                        className="w-full h-20 object-cover rounded"
                      />
                      <p className="text-xs text-muted-foreground mt-1 truncate">
                        Image {index + 1}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground px-2">
                  No attachments yet. Add images to your document.
                </p>
              )}
            </>
          )}

          {activeTab === "search" && (
            <>
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                Search in Document
              </h3>
              <Input
                type="text"
                placeholder="Search content..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="mb-3"
              />
              {searchTerm ? (
                <>
                  {searchMatches && (
                    <div className="mb-3 px-2 py-2 bg-sidebar-accent rounded-md">
                      <p className="text-xs text-muted-foreground">
                        Found in document content
                      </p>
                    </div>
                  )}
                  {filteredItems.length > 0 ? (
                    <>
                      <p className="text-xs text-muted-foreground px-2 mb-2">Matching headings:</p>
                      {filteredItems.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => scrollToHeading(item.id)}
                          className="w-full text-left px-2 py-1.5 text-sm text-sidebar-foreground hover:bg-sidebar-accent rounded-md transition-colors flex items-center gap-2"
                          style={{ paddingLeft: `${(item.level - 1) * 1 + 0.5}rem` }}
                        >
                          <ChevronRight className="h-3 w-3 flex-shrink-0" />
                          <span className="truncate">{item.text}</span>
                        </button>
                      ))}
                    </>
                  ) : !searchMatches ? (
                    <p className="text-sm text-muted-foreground px-2">
                      No matches found.
                    </p>
                  ) : null}
                </>
              ) : (
                <p className="text-sm text-muted-foreground px-2">
                  Enter a search term to search the entire document.
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
