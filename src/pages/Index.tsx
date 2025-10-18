import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { TopNav } from "@/components/TopNav";
import { NoteSidebar } from "@/components/NoteSidebar";
import { NoteEditor } from "@/components/NoteEditor";
import { NoteCard } from "@/components/NoteCard";
import { MobileNav } from "@/components/MobileNav";
import { FolderDialog } from "@/components/FolderDialog";
import { Button } from "@/components/ui/button";
import { Note } from "@/types/note";
import { FileText, Home, Trash2, MoreVertical } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { User } from "@supabase/supabase-js";

const Index = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const [view, setView] = useState<"list" | "editor">("list");
  const [mobileView, setMobileView] = useState<"home" | "search" | "profile">("home");
  const [folderDialogOpen, setFolderDialogOpen] = useState(false);
  const [currentParentId, setCurrentParentId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const navigate = useNavigate();

  // Auth check
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        setUser(session.user);
        fetchNotes();
      } else {
        navigate("/auth");
      }
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        setUser(session.user);
        fetchNotes();
      } else {
        setUser(null);
        navigate("/auth");
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  // Fetch notes from database
  const fetchNotes = async () => {
    const { data, error } = await supabase
      .from("notes")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      toast({
        title: "Error",
        description: "Failed to load notes",
        variant: "destructive",
      });
    } else if (data) {
      setNotes(data.map(note => ({
        id: note.id,
        title: note.title,
        content: note.content,
        createdAt: new Date(note.created_at),
        updatedAt: new Date(note.updated_at),
        isFolder: note.is_folder,
        parentId: note.parent_id,
        tasks: (note.tasks as any) || [],
      })));
    }
  };

  const selectedNote = notes.find((note) => note.id === selectedNoteId);

  const handleNewNote = async (parentId: string | null = null) => {
    if (!user) return;

    const { data, error } = await supabase
      .from("notes")
      .insert([
        {
          title: "Untitled",
          content: "",
          is_folder: false,
          parent_id: parentId,
          user_id: user.id,
          tasks: [],
        },
      ])
      .select()
      .single();

    if (error) {
      toast({
        title: "Error",
        description: "Failed to create note",
        variant: "destructive",
      });
    } else if (data) {
      const newNote: Note = {
        id: data.id,
        title: data.title,
        content: data.content,
        createdAt: new Date(data.created_at),
        updatedAt: new Date(data.updated_at),
        isFolder: data.is_folder,
        parentId: data.parent_id,
        tasks: (data.tasks as any) || [],
      };
      setNotes([newNote, ...notes]);
      setSelectedNoteId(newNote.id);
      setView("editor");
    }
  };

  const handleNewFolder = (parentId: string | null = null) => {
    setCurrentParentId(parentId);
    setFolderDialogOpen(true);
  };

  const handleCreateFolder = async (name: string, parentId: string | null) => {
    if (!user) return;

    const { data, error } = await supabase
      .from("notes")
      .insert([
        {
          title: name,
          content: "",
          is_folder: true,
          parent_id: parentId,
          user_id: user.id,
          tasks: [],
        },
      ])
      .select()
      .single();

    if (error) {
      toast({
        title: "Error",
        description: "Failed to create folder",
        variant: "destructive",
      });
    } else if (data) {
      const newFolder: Note = {
        id: data.id,
        title: data.title,
        content: data.content,
        createdAt: new Date(data.created_at),
        updatedAt: new Date(data.updated_at),
        isFolder: data.is_folder,
        parentId: data.parent_id,
        tasks: (data.tasks as any) || [],
      };
      setNotes([newFolder, ...notes]);
      setFolderDialogOpen(false);
    }
  };

  const handleUpdateNote = async (noteId: string, updates: Partial<Note>) => {
    const { error } = await supabase
      .from("notes")
      .update({
        title: updates.title,
        content: updates.content,
        tasks: updates.tasks as any,
        updated_at: new Date().toISOString(),
      })
      .eq("id", noteId);

    if (!error) {
      setNotes((prev) =>
        prev.map((note) => (note.id === noteId ? { ...note, ...updates, updatedAt: new Date() } : note))
      );
    }
  };

  const handleSelectNote = (noteId: string) => {
    setSelectedNoteId(noteId);
    const note = notes.find((n) => n.id === noteId);
    if (note && !note.isFolder) {
      setView("editor");
    }
  };

  const handleDeleteNote = async (noteId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    const noteToDelete = notes.find((n) => n.id === noteId);
    
    const { error } = await supabase
      .from("notes")
      .delete()
      .eq("id", noteId);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to delete",
        variant: "destructive",
      });
    } else {
      setNotes((prev) => prev.filter((n) => n.id !== noteId));
      
      if (selectedNoteId === noteId) {
        setSelectedNoteId(null);
        setView("list");
      }
      
      toast({
        description: `${noteToDelete?.isFolder ? "Folder" : "Note"} deleted successfully`,
        duration: 2000,
      });
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/auth");
  };

  const rootNotes = notes.filter((note) => note.parentId === null);
  const getChildren = (parentId: string) => notes.filter((note) => note.parentId === parentId);

  const filteredNotes = searchQuery
    ? rootNotes.filter(
        (note) =>
          note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          note.content.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : rootNotes;

  if (loading) {
    return <div className="h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-background">
      <TopNav
        onNewNote={() => handleNewNote()}
        onHomeClick={() => setView("list")}
        onNewFolder={() => handleNewFolder()}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSignOut={handleSignOut}
      />

      <div className="flex pt-14">
        <main className="flex-1 pb-20 md:pb-0">
          {view === "list" ? (
            <div className="max-w-7xl mx-auto p-8">
              <h1 className="text-3xl font-semibold mb-8 text-foreground">All Docs</h1>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredNotes.map((note) => (
                  <div
                    key={note.id}
                    onClick={() => handleSelectNote(note.id)}
                    className="group relative bg-card/50 border border-border/50 rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:border-primary/30 hover:bg-card/70 backdrop-blur-sm min-h-[320px] flex flex-col"
                  >
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 hover:bg-destructive/10"
                          >
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            className="text-destructive focus:text-destructive"
                            onClick={(e) => handleDeleteNote(note.id, e)}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2 text-foreground group-hover:text-primary transition-colors pr-8">
                        {note.title}
                      </h3>
                      <p className="text-sm text-muted-foreground/80 mb-6">
                        Updated {formatDistanceToNow(note.updatedAt, { addSuffix: true })}
                      </p>
                      
                      {/* Preview nested notes */}
                      <div className="space-y-3 mt-4">
                        {getChildren(note.id)
                          .slice(0, 3)
                          .map((childNote) => (
                            <div key={childNote.id} className="flex items-center gap-2 text-sm text-muted-foreground/70 bg-muted/20 rounded-lg p-2">
                              <FileText className="h-3.5 w-3.5 flex-shrink-0" />
                              <span className="truncate">{childNote.title}</span>
                            </div>
                          ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredNotes.length === 0 && rootNotes.length > 0 && (
                <div className="flex flex-col items-center justify-center py-20 col-span-full">
                  <div className="text-center">
                    <p className="text-muted-foreground mb-4">
                      No notes match your search. Try a different query.
                    </p>
                  </div>
                </div>
              )}

              {rootNotes.length === 0 && (
                <div className="flex flex-col items-center justify-center py-20">
                  <div className="text-center">
                    <p className="text-muted-foreground mb-4">
                      Your notes will appear here. Start by creating a new one.
                    </p>
                  </div>
                </div>
              )}
            </div>
          ) : selectedNote && !selectedNote.isFolder ? (
            <NoteEditor note={selectedNote} onUpdate={handleUpdateNote} />
          ) : (
            <div className="flex items-center justify-center h-full">
              <p className="text-muted-foreground">Select a note to view</p>
            </div>
          )}
        </main>
      </div>

      <MobileNav
        currentView={mobileView}
        onViewChange={setMobileView}
        onNewNote={() => handleNewNote()}
      />

      <FolderDialog
        open={folderDialogOpen}
        onOpenChange={setFolderDialogOpen}
        onCreateFolder={handleCreateFolder}
        parentId={currentParentId}
      />
    </div>
  );
};

export default Index;
