import { Home, Search, Plus, User } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MobileNavProps {
  currentView: "home" | "search" | "profile";
  onViewChange: (view: "home" | "search" | "profile") => void;
  onNewNote: () => void;
}

export const MobileNav = ({ currentView, onViewChange, onNewNote }: MobileNavProps) => {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 safe-area-inset">
      <div className="flex items-center justify-around h-16 px-2">
        <Button
          variant="ghost"
          size="icon"
          className={`mobile-tap-target ${currentView === "home" ? "text-primary" : "text-muted-foreground"}`}
          onClick={() => onViewChange("home")}
        >
          <Home className="h-5 w-5" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className={`mobile-tap-target ${currentView === "search" ? "text-primary" : "text-muted-foreground"}`}
          onClick={() => onViewChange("search")}
        >
          <Search className="h-5 w-5" />
        </Button>

        <Button
          size="icon"
          className="h-12 w-12 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg mobile-tap-target"
          onClick={onNewNote}
        >
          <Plus className="h-6 w-6" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className={`mobile-tap-target ${currentView === "profile" ? "text-primary" : "text-muted-foreground"}`}
          onClick={() => onViewChange("profile")}
        >
          <User className="h-5 w-5" />
        </Button>
      </div>
    </nav>
  );
};
