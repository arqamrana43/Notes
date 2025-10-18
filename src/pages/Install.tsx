import { Smartphone, Monitor, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const Install = () => {
  const navigate = useNavigate();
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstallable, setIsInstallable] = useState(false);

  useEffect(() => {
    const handler = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsInstallable(true);
    };

    window.addEventListener("beforeinstallprompt", handler);

    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === "accepted") {
      setDeferredPrompt(null);
      setIsInstallable(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-foreground">Install MemoVault</h1>
          <p className="text-muted-foreground text-lg">
            Add MemoVault to your home screen for a native app experience
          </p>
        </div>

        {isInstallable && (
          <Card className="p-6 bg-primary/10 border-primary">
            <div className="flex flex-col items-center gap-4 text-center">
              <Download className="h-12 w-12 text-primary" />
              <h2 className="text-xl font-semibold text-foreground">Install Available!</h2>
              <p className="text-muted-foreground">
                Click the button below to install MemoVault on your device
              </p>
              <Button onClick={handleInstallClick} size="lg" className="w-full max-w-xs">
                Install Now
              </Button>
            </div>
          </Card>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6 space-y-4">
            <div className="flex items-center gap-3">
              <Smartphone className="h-8 w-8 text-primary" />
              <h2 className="text-2xl font-semibold text-foreground">iPhone / iOS</h2>
            </div>
            <ol className="space-y-3 text-muted-foreground">
              <li className="flex gap-2">
                <span className="font-semibold text-foreground">1.</span>
                <span>Open this page in Safari browser</span>
              </li>
              <li className="flex gap-2">
                <span className="font-semibold text-foreground">2.</span>
                <span>Tap the Share button (square with arrow pointing up)</span>
              </li>
              <li className="flex gap-2">
                <span className="font-semibold text-foreground">3.</span>
                <span>Scroll down and tap "Add to Home Screen"</span>
              </li>
              <li className="flex gap-2">
                <span className="font-semibold text-foreground">4.</span>
                <span>Tap "Add" in the top right corner</span>
              </li>
            </ol>
          </Card>

          <Card className="p-6 space-y-4">
            <div className="flex items-center gap-3">
              <Monitor className="h-8 w-8 text-primary" />
              <h2 className="text-2xl font-semibold text-foreground">Android</h2>
            </div>
            <ol className="space-y-3 text-muted-foreground">
              <li className="flex gap-2">
                <span className="font-semibold text-foreground">1.</span>
                <span>Open this page in Chrome browser</span>
              </li>
              <li className="flex gap-2">
                <span className="font-semibold text-foreground">2.</span>
                <span>Tap the menu button (three dots) in the top right</span>
              </li>
              <li className="flex gap-2">
                <span className="font-semibold text-foreground">3.</span>
                <span>Tap "Add to Home screen" or "Install app"</span>
              </li>
              <li className="flex gap-2">
                <span className="font-semibold text-foreground">4.</span>
                <span>Confirm by tapping "Add" or "Install"</span>
              </li>
            </ol>
          </Card>
        </div>

        <div className="text-center">
          <Button variant="outline" onClick={() => navigate("/")} className="min-w-[200px]">
            Back to App
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Install;
