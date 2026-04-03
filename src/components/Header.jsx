"use client"

import { Button } from "@/components/ui/button"

const translations = {
  en: {
    title: "EduGuide",
    subtitle: "Career & Education Guidance Platform",
    bookmarks: "Bookmarks",
  },
  hi: {
    title: "एडुगाइड",
    subtitle: "करियर और शिक्षा मार्गदर्शन प्लेटफॉर्म",
    bookmarks: "बुकमार्क",
  },
}

export default function Header({ language, onLanguageChange, onToggleBookmarks, bookmarksCount }) {
  const t = translations[language]

  return (
    <header className="bg-primary text-primary-foreground shadow-lg">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">{t.title}</h1>
            <p className="text-sm opacity-90">{t.subtitle}</p>
          </div>

          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={onToggleBookmarks}
              className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              {t.bookmarks} ({bookmarksCount})
            </Button>

            <div className="flex gap-2">
              <Button
                variant={language === "en" ? "secondary" : "outline"}
                size="sm"
                onClick={() => onLanguageChange("en")}
                className={
                  language === "en"
                    ? ""
                    : "bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                }
              >
                EN
              </Button>
              <Button
                variant={language === "hi" ? "secondary" : "outline"}
                size="sm"
                onClick={() => onLanguageChange("hi")}
                className={
                  language === "hi"
                    ? ""
                    : "bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                }
              >
                हिं
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
