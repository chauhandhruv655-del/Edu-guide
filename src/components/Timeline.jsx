"use client"

import { Button } from "@/components/ui/button"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const translations = {
  en: {
    title: "Important Timeline",
    subtitle: "Key dates and deadlines for your academic journey",
    back: "Back to Dashboard", // Added back button text
    months: {
      january: "January",
      february: "February",
      march: "March",
      april: "April",
      may: "May",
      june: "June",
      july: "July",
      august: "August",
      september: "September",
      october: "October",
      november: "November",
      december: "December",
    },
    upcoming: "Upcoming",
    completed: "Completed",
    inProgress: "In Progress",
  },
  hi: {
    title: "महत्वपूर्ण समयसीमा",
    subtitle: "आपकी शैक्षणिक यात्रा के लिए मुख्य तिथियां और समय सीमा",
    back: "डैशबोर्ड पर वापस जाएं", // Added back button text in Hindi
    months: {
      january: "जनवरी",
      february: "फरवरी",
      march: "मार्च",
      april: "अप्रैल",
      may: "मई",
      june: "जून",
      july: "जुलाई",
      august: "अगस्त",
      september: "सितंबर",
      october: "अक्टूबर",
      november: "नवंबर",
      december: "दिसंबर",
    },
    upcoming: "आगामी",
    completed: "पूर्ण",
    inProgress: "प्रगति में",
  },
}

const timelineData = {
  en: [
    {
      id: 1,
      title: "JEE Main Registration",
      description: "Registration for JEE Main entrance exam opens",
      month: "january",
      date: "15-31",
      status: "upcoming",
      category: "Engineering",
    },
    {
      id: 2,
      title: "NEET Application",
      description: "NEET application form submission deadline",
      month: "february",
      date: "1-28",
      status: "upcoming",
      category: "Medical",
    },
    {
      id: 3,
      title: "Board Exam Results",
      description: "Class 12th board examination results declaration",
      month: "may",
      date: "15-31",
      status: "upcoming",
      category: "General",
    },
    {
      id: 4,
      title: "JEE Main Exam",
      description: "JEE Main examination dates",
      month: "april",
      date: "6-20",
      status: "upcoming",
      category: "Engineering",
    },
    {
      id: 5,
      title: "NEET Exam",
      description: "NEET entrance examination",
      month: "may",
      date: "5",
      status: "upcoming",
      category: "Medical",
    },
    {
      id: 6,
      title: "College Admissions",
      description: "University admission process begins",
      month: "june",
      date: "1-30",
      status: "upcoming",
      category: "General",
    },
    {
      id: 7,
      title: "Counselling Process",
      description: "Counselling and seat allocation for various courses",
      month: "july",
      date: "1-31",
      status: "upcoming",
      category: "General",
    },
    {
      id: 8,
      title: "Academic Session Starts",
      description: "New academic session begins in colleges",
      month: "august",
      date: "1-15",
      status: "upcoming",
      category: "General",
    },
  ],
  hi: [
    {
      id: 1,
      title: "JEE मुख्य पंजीकरण",
      description: "JEE मुख्य प्रवेश परीक्षा के लिए पंजीकरण शुरू",
      month: "january",
      date: "15-31",
      status: "upcoming",
      category: "इंजीनियरिंग",
    },
    {
      id: 2,
      title: "NEET आवेदन",
      description: "NEET आवेदन पत्र जमा करने की अंतिम तिथि",
      month: "february",
      date: "1-28",
      status: "upcoming",
      category: "मेडिकल",
    },
    {
      id: 3,
      title: "बोर्ड परीक्षा परिणाम",
      description: "कक्षा 12वीं बोर्ड परीक्षा परिणाम घोषणा",
      month: "may",
      date: "15-31",
      status: "upcoming",
      category: "सामान्य",
    },
    {
      id: 4,
      title: "JEE मुख्य परीक्षा",
      description: "JEE मुख्य परीक्षा की तिथियां",
      month: "april",
      date: "6-20",
      status: "upcoming",
      category: "इंजीनियरिंग",
    },
    {
      id: 5,
      title: "NEET परीक्षा",
      description: "NEET प्रवेश परीक्षा",
      month: "may",
      date: "5",
      status: "upcoming",
      category: "मेडिकल",
    },
    {
      id: 6,
      title: "कॉलेज प्रवेश",
      description: "विश्वविद्यालय प्रवेश प्रक्रिया शुरू",
      month: "june",
      date: "1-30",
      status: "upcoming",
      category: "सामान्य",
    },
    {
      id: 7,
      title: "काउंसलिंग प्रक्रिया",
      description: "विभिन्न पाठ्यक्रमों के लिए काउंसलिंग और सीट आवंटन",
      month: "july",
      date: "1-31",
      status: "upcoming",
      category: "सामान्य",
    },
    {
      id: 8,
      title: "शैक्षणिक सत्र शुरू",
      description: "कॉलेजों में नया शैक्षणिक सत्र शुरू",
      month: "august",
      date: "1-15",
      status: "upcoming",
      category: "सामान्य",
    },
  ],
}

export default function Timeline({ onBack, language }) {
  const t = translations[language]
  const events = timelineData[language]

  const statusColors = {
    upcoming: "bg-blue-100 text-blue-800",
    inProgress: "bg-orange-100 text-orange-800",
    completed: "bg-green-100 text-green-800",
  }

  const categoryColors = {
    Engineering: "bg-purple-100 text-purple-800",
    Medical: "bg-red-100 text-red-800",
    General: "bg-gray-100 text-gray-800",
    इंजीनियरिंग: "bg-purple-100 text-purple-800",
    मेडिकल: "bg-red-100 text-red-800",
    सामान्य: "bg-gray-100 text-gray-800",
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          {t.back}
        </Button>
      </div>

      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">{t.title}</h1>
        <p className="text-muted-foreground">{t.subtitle}</p>
      </div>

      <div className="space-y-4">
        {events.map((event, index) => (
          <Card key={event.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-16 text-center">
                  <div className="text-2xl font-bold text-primary">{event.date}</div>
                  <div className="text-sm text-muted-foreground capitalize">{t.months[event.month]}</div>
                </div>

                <div className="flex-1 space-y-2">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold">{event.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{event.description}</p>
                    </div>
                    <div className="flex gap-2">
                      <Badge className={categoryColors[event.category]}>{event.category}</Badge>
                      <Badge className={statusColors[event.status]}>{t[event.status]}</Badge>
                    </div>
                  </div>
                </div>
              </div>

              {index < events.length - 1 && (
                <div className="ml-8 mt-4 h-8 border-l-2 border-dashed border-border"></div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
