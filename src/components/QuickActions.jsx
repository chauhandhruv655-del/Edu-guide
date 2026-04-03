"use client"

import { Button } from "@/components/ui/button"

const translations = {
  en: {
    quiz: "Quiz",
    dashboard: "Dashboard",
    colleges: "Colleges",
    materials: "Study Materials",
    timeline: "Timeline",
  },
  hi: {
    quiz: "प्रश्नोत्तरी",
    dashboard: "डैशबोर्ड",
    colleges: "कॉलेज",
    materials: "अध्ययन सामग्री",
    timeline: "समयसीमा",
  },
}

export default function QuickActions({ onNavigate, currentView, language }) {
  const t = translations[language]

  const actions = [
    { key: "quiz", label: t.quiz, icon: "📝" },
    { key: "dashboard", label: t.dashboard, icon: "📊" },
    { key: "colleges", label: t.colleges, icon: "🏫" },
    { key: "study-material", label: t.materials, icon: "📚" },
    { key: "timeline", label: t.timeline, icon: "📅" },
  ]

  return (
    <div className="fixed bottom-6 left-6 flex gap-2 z-30">
      {actions.map((action) => (
        <Button
          key={action.key}
          variant={currentView === action.key ? "default" : "outline"}
          size="sm"
          onClick={() => onNavigate(action.key)}
          className="flex items-center gap-2"
        >
          <span>{action.icon}</span>
          <span className="hidden sm:inline">{action.label}</span>
        </Button>
      ))}
    </div>
  )
}
