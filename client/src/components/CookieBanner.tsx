import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { X, Cookie, Settings } from "lucide-react";
import { Link } from "wouter";

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [preferences, setPreferences] = useState({
    necessary: true,
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    const cookieConsent = localStorage.getItem("cookieConsent");
    if (!cookieConsent) {
      setIsVisible(true);
    }
  }, []);

  const acceptAll = () => {
    const consent = {
      necessary: true,
      analytics: true,
      marketing: true,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem("cookieConsent", JSON.stringify(consent));
    setIsVisible(false);
    console.log("All cookies accepted:", consent);
  };

  const acceptNecessary = () => {
    const consent = {
      necessary: true,
      analytics: false,
      marketing: false,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem("cookieConsent", JSON.stringify(consent));
    setIsVisible(false);
    console.log("Only necessary cookies accepted:", consent);
  };

  const savePreferences = () => {
    const consent = {
      ...preferences,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem("cookieConsent", JSON.stringify(consent));
    setIsVisible(false);
    console.log("Custom cookie preferences saved:", consent);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 animate-in slide-in-from-bottom-4">
      <Card className="max-w-5xl mx-auto p-6 shadow-2xl border-border">
        <div className="flex items-start gap-4">
          <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <Cookie className="h-5 w-5 text-primary" />
          </div>
          
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Ta strona używa plików cookies
            </h3>
            
            {!showSettings ? (
              <>
                <p className="text-sm text-muted-foreground mb-4">
                  Używamy plików cookies, aby zapewnić prawidłowe działanie platformy, analizować ruch oraz personalizować treści. 
                  Korzystając z platformy, zgadzasz się na używanie cookies zgodnie z naszą{" "}
                  <Link href="/cookie-policy" className="text-primary hover:underline">
                    polityką cookies
                  </Link>
                  .
                </p>
                
                <div className="flex flex-wrap gap-3">
                  <Button
                    onClick={acceptAll}
                    data-testid="button-accept-all-cookies"
                  >
                    Akceptuj wszystkie
                  </Button>
                  <Button
                    variant="outline"
                    onClick={acceptNecessary}
                    data-testid="button-accept-necessary-cookies"
                  >
                    Tylko niezbędne
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => setShowSettings(true)}
                    data-testid="button-cookie-settings"
                  >
                    <Settings className="h-4 w-4 mr-2" />
                    Ustawienia
                  </Button>
                </div>
              </>
            ) : (
              <>
                <div className="space-y-4 mb-4">
                  <div className="flex items-center justify-between py-2 border-b border-border">
                    <div className="flex-1">
                      <p className="font-medium text-foreground">Pliki niezbędne</p>
                      <p className="text-sm text-muted-foreground">Wymagane do działania platformy</p>
                    </div>
                    <div className="text-sm font-medium text-muted-foreground">Zawsze aktywne</div>
                  </div>
                  
                  <div className="flex items-center justify-between py-2 border-b border-border">
                    <div className="flex-1">
                      <p className="font-medium text-foreground">Pliki analityczne</p>
                      <p className="text-sm text-muted-foreground">Pomoc w ulepszaniu platformy</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={preferences.analytics}
                        onChange={(e) => setPreferences({ ...preferences, analytics: e.target.checked })}
                        className="sr-only peer"
                        data-testid="checkbox-analytics-cookies"
                      />
                      <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-ring rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-border after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between py-2">
                    <div className="flex-1">
                      <p className="font-medium text-foreground">Pliki marketingowe</p>
                      <p className="text-sm text-muted-foreground">Personalizacja reklam</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={preferences.marketing}
                        onChange={(e) => setPreferences({ ...preferences, marketing: e.target.checked })}
                        className="sr-only peer"
                        data-testid="checkbox-marketing-cookies"
                      />
                      <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-ring rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-border after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <Button
                    onClick={savePreferences}
                    data-testid="button-save-cookie-preferences"
                  >
                    Zapisz preferencje
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => setShowSettings(false)}
                    data-testid="button-back-cookie-banner"
                  >
                    Wróć
                  </Button>
                </div>
              </>
            )}
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsVisible(false)}
            className="shrink-0"
            data-testid="button-close-cookie-banner"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </Card>
    </div>
  );
}
