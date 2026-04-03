"use client"

import { useState } from "react"
import Header from "@/components/Header"
import WelcomePage from "@/components/WelcomePage"
import Quiz from "@/components/Quiz"
import Dashboard from "@/components/Dashboard"
import CourseMapping from "@/components/CourseMapping"
import CollegesList from "@/components/CollegesList"
import Timeline from "@/components/Timeline"
import Chatbot from "@/components/Chatbot"
import BookmarksSidebar from "@/components/BookmarksSidebar"
import QuickActions from "@/components/QuickActions"
import StudyMaterial from "@/components/StudyMaterial" // Import StudyMaterial component

export default function App() {
  const [currentView, setCurrentView] = useState("welcome")
  const [language, setLanguage] = useState("en")
  const [quizResult, setQuizResult] = useState(null)
  const [bookmarks, setBookmarks] = useState({
    courses: [],
    colleges: [],
  })
  const [showBookmarks, setShowBookmarks] = useState(false)
  const [showChatbot, setShowChatbot] = useState(false)

  const addBookmark = (type, item) => {
    setBookmarks((prev) => ({
      ...prev,
      [type]: [...prev[type], item],
    }))
  }

  const removeBookmark = (type, itemId) => {
    setBookmarks((prev) => ({
      ...prev,
      [type]: prev[type].filter((item) => item.id !== itemId),
    }))
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case "welcome":
        return <WelcomePage onStartQuiz={() => setCurrentView("quiz")} language={language} />
      case "quiz":
        return (
          <Quiz
            onComplete={(result) => {
              setQuizResult(result)
              setCurrentView("dashboard")
            }}
            onBack={() => setCurrentView("welcome")}
            language={language}
          />
        )
      case "dashboard":
        return <Dashboard quizResult={quizResult} onNavigate={setCurrentView} language={language} />
      case "courses":
        return (
          <CourseMapping
            stream={quizResult?.stream}
            onBookmark={(course) => addBookmark("courses", course)}
            bookmarkedCourses={bookmarks.courses}
            onBack={() => setCurrentView("dashboard")}
            language={language}
          />
        )
      case "colleges":
        return (
          <CollegesList
            onBookmark={(college) => addBookmark("colleges", college)}
            bookmarkedColleges={bookmarks.colleges}
            onBack={() => setCurrentView("dashboard")}
            language={language}
          />
        )
      case "study-material":
        return (
          <StudyMaterial stream={quizResult?.stream} onBack={() => setCurrentView("dashboard")} language={language} />
        )
      case "timeline":
        return <Timeline onBack={() => setCurrentView("dashboard")} language={language} />
      default:
        return <WelcomePage onStartQuiz={() => setCurrentView("quiz")} language={language} />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header
        language={language}
        onLanguageChange={setLanguage}
        onToggleBookmarks={() => setShowBookmarks(!showBookmarks)}
        bookmarksCount={bookmarks.courses.length + bookmarks.colleges.length}
      />

      <div className="flex">
        <main className="flex-1 p-6">{renderCurrentView()}</main>

        {showBookmarks && (
          <BookmarksSidebar
            bookmarks={bookmarks}
            onRemoveBookmark={removeBookmark}
            onClose={() => setShowBookmarks(false)}
            language={language}
          />
        )}
      </div>

      <QuickActions onNavigate={setCurrentView} currentView={currentView} language={language} />

      {showChatbot && <Chatbot onClose={() => setShowChatbot(false)} language={language} />}

      <button
        onClick={() => setShowChatbot(true)}
        className="fixed bottom-6 right-6 bg-primary text-primary-foreground p-4 rounded-full shadow-lg hover:bg-primary/90 transition-colors z-40"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
      </button>
    </div>
  )
}