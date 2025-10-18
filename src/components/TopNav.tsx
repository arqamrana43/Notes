import { Search, Home, FileText, FolderPlus, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface TopNavProps {
  onNewNote: () => void;
  onHomeClick: () => void;
  onNewFolder: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSignOut: () => void;
}

export const TopNav = ({ onNewNote, onHomeClick, onNewFolder, searchQuery, onSearchChange, onSignOut }: TopNavProps) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-14 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-full items-center justify-between px-4 gap-4">
        <div className="flex items-center gap-3 flex-1 max-w-2xl">
          <Button
            variant="ghost"
            size="icon"
            onClick={onHomeClick}
            className="hover:bg-accent"
          >
            <Home className="h-5 w-5" />
          </Button>
          <Search className="h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="border-0 bg-muted/40 focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-muted-foreground rounded-lg"
          />
        </div>

        <div className="flex items-center gap-2">
          <Button
            onClick={onNewNote}
            size="sm"
            variant="outline"
            className="gap-2 border-primary/30 hover:bg-primary/10"
          >
            <FileText className="h-4 w-4 text-primary" />
            <span className="hidden sm:inline">New Doc</span>
          </Button>

          <Button
            onClick={onNewFolder}
            size="sm"
            variant="outline"
            className="gap-2 border-border"
          >
            <FolderPlus className="h-4 w-4" />
            <span className="hidden sm:inline">Create Folder</span>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={onSignOut}
            title="Sign out"
          >
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};
