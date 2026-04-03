"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const translations = {
  en: {
    title: "Study Materials & Resources",
    subtitle: "Access subject-wise notes and resources for your stream",
    allStreams: "All Streams",
    searchPlaceholder: "Search materials...",
    download: "Download",
    view: "View",
    watch: "Watch",
    access: "Access",
    noResults: "No study materials found matching your search.",
    filterByStream: "Filter by Stream",
    filterByType: "Filter by Type",
    allTypes: "All Types",
    pdf: "PDF",
    video: "Video",
    notes: "Notes",
    link: "Link",
    quiz: "Quiz",
    pages: "pages",
    minutes: "min",
    free: "Free",
    premium: "Premium",
    back: "Back to Dashboard", // Added back button text
  },
  hi: {
    title: "अध्ययन सामग्री और संसाधन",
    subtitle: "अपनी स्ट्रीम के लिए विषयवार नोट्स और संसाधनों तक पहुंच",
    allStreams: "सभी स्ट्रीम",
    searchPlaceholder: "सामग्री खोजें...",
    download: "डाउनलोड करें",
    view: "देखें",
    watch: "देखें",
    access: "पहुंच",
    noResults: "आपकी खोज से मेल खाने वाली कोई अध्ययन सामग्री नहीं मिली।",
    filterByStream: "स्ट्रीम के अनुसार फ़िल्टर करें",
    filterByType: "प्रकार के अनुसार फ़िल्टर करें",
    allTypes: "सभी प्रकार",
    pdf: "PDF",
    video: "वीडियो",
    notes: "नोट्स",
    link: "लिंक",
    quiz: "प्रश्नोत्तरी",
    pages: "पृष्ठ",
    minutes: "मिनट",
    free: "मुफ्त",
    premium: "प्रीमियम",
    back: "डैशबोर्ड पर वापस जाएं", // Added back button text in Hindi
  },
}

const studyMaterialsData = {
  en: [
    // Science Stream
    {
      id: 1,
      title: "Physics Class 12 - Mechanics",
      subject: "Physics",
      stream: "science",
      type: "pdf",
      description: "Complete notes on mechanics including motion, force, and energy",
      pages: 45,
      isPremium: false,
      downloadUrl: "#",
    },
    {
      id: 2,
      title: "Organic Chemistry Video Lectures",
      subject: "Chemistry",
      stream: "science",
      type: "video",
      description: "Comprehensive video series on organic chemistry reactions",
      duration: 180,
      isPremium: true,
      downloadUrl: "#",
    },
    {
      id: 3,
      title: "Mathematics - Calculus Practice",
      subject: "Mathematics",
      stream: "science",
      type: "quiz",
      description: "Interactive practice questions on differential and integral calculus",
      questions: 50,
      isPremium: false,
      downloadUrl: "#",
    },
    {
      id: 4,
      title: "Biology - Cell Structure Notes",
      subject: "Biology",
      stream: "science",
      type: "notes",
      description: "Detailed notes on cell structure and functions",
      pages: 25,
      isPremium: false,
      downloadUrl: "#",
    },

    // Commerce Stream
    {
      id: 5,
      title: "Accountancy - Financial Statements",
      subject: "Accountancy",
      stream: "commerce",
      type: "pdf",
      description: "Complete guide to preparing and analyzing financial statements",
      pages: 60,
      isPremium: false,
      downloadUrl: "#",
    },
    {
      id: 6,
      title: "Economics - Microeconomics Lectures",
      subject: "Economics",
      stream: "commerce",
      type: "video",
      description: "Video lectures covering demand, supply, and market structures",
      duration: 240,
      isPremium: true,
      downloadUrl: "#",
    },
    {
      id: 7,
      title: "Business Studies - Management Principles",
      subject: "Business Studies",
      stream: "commerce",
      type: "notes",
      description: "Key principles of management and organizational behavior",
      pages: 35,
      isPremium: false,
      downloadUrl: "#",
    },

    // Arts Stream
    {
      id: 8,
      title: "History - Modern India",
      subject: "History",
      stream: "arts",
      type: "pdf",
      description: "Comprehensive study material on modern Indian history",
      pages: 80,
      isPremium: false,
      downloadUrl: "#",
    },
    {
      id: 9,
      title: "English Literature - Poetry Analysis",
      subject: "English",
      stream: "arts",
      type: "video",
      description: "Video analysis of major poems and literary techniques",
      duration: 150,
      isPremium: true,
      downloadUrl: "#",
    },
    {
      id: 10,
      title: "Political Science - Indian Constitution",
      subject: "Political Science",
      stream: "arts",
      type: "notes",
      description: "Detailed notes on Indian Constitution and governance",
      pages: 40,
      isPremium: false,
      downloadUrl: "#",
    },

    // Vocational Stream
    {
      id: 11,
      title: "Web Development - HTML & CSS",
      subject: "Computer Science",
      stream: "vocational",
      type: "video",
      description: "Complete tutorial series on HTML and CSS fundamentals",
      duration: 300,
      isPremium: false,
      downloadUrl: "#",
    },
    {
      id: 12,
      title: "Digital Marketing Strategies",
      subject: "Marketing",
      stream: "vocational",
      type: "pdf",
      description: "Modern digital marketing techniques and case studies",
      pages: 55,
      isPremium: true,
      downloadUrl: "#",
    },
    {
      id: 13,
      title: "Graphic Design Principles",
      subject: "Design",
      stream: "vocational",
      type: "link",
      description: "Interactive course on design principles and tools",
      isPremium: false,
      downloadUrl: "#",
    },
  ],
  hi: [
    // Science Stream
    {
      id: 1,
      title: "भौतिकी कक्षा 12 - यांत्रिकी",
      subject: "भौतिकी",
      stream: "science",
      type: "pdf",
      description: "गति, बल और ऊर्जा सहित यांत्रिकी पर पूर्ण नोट्स",
      pages: 45,
      isPremium: false,
      downloadUrl: "#",
    },
    {
      id: 2,
      title: "कार्बनिक रसायन वीडियो व्याख्यान",
      subject: "रसायन",
      stream: "science",
      type: "video",
      description: "कार्बनिक रसायन अभिक्रियाओं पर व्यापक वीडियो श्रृंखला",
      duration: 180,
      isPremium: true,
      downloadUrl: "#",
    },
    {
      id: 3,
      title: "गणित - कैलकुलस अभ्यास",
      subject: "गणित",
      stream: "science",
      type: "quiz",
      description: "अवकलन और समाकलन कैलकुलस पर इंटरैक्टिव अभ्यास प्रश्न",
      questions: 50,
      isPremium: false,
      downloadUrl: "#",
    },
    {
      id: 4,
      title: "जीव विज्ञान - कोशिका संरचना नोट्स",
      subject: "जीव विज्ञान",
      stream: "science",
      type: "notes",
      description: "कोशिका संरचना और कार्यों पर विस्तृत नोट्स",
      pages: 25,
      isPremium: false,
      downloadUrl: "#",
    },

    // Commerce Stream
    {
      id: 5,
      title: "लेखांकन - वित्तीय विवरण",
      subject: "लेखांकन",
      stream: "commerce",
      type: "pdf",
      description: "वित्तीय विवरण तैयार करने और विश्लेषण करने की पूर्ण गाइड",
      pages: 60,
      isPremium: false,
      downloadUrl: "#",
    },
    {
      id: 6,
      title: "अर्थशास्त्र - सूक्ष्म अर्थशास्त्र व्याख्यान",
      subject: "अर्थशास्त्र",
      stream: "commerce",
      type: "video",
      description: "मांग, आपूर्ति और बाजार संरचनाओं को कवर करने वाले वीडियो व्याख्यान",
      duration: 240,
      isPremium: true,
      downloadUrl: "#",
    },
    {
      id: 7,
      title: "व्यापारिक अध्ययन - प्रबंधन सिद्धांत",
      subject: "व्यापारिक अध्ययन",
      stream: "commerce",
      type: "notes",
      description: "प्रबंधन और संगठनात्मक व्यवहार के मुख्य सिद्धांत",
      pages: 35,
      isPremium: false,
      downloadUrl: "#",
    },

    // Arts Stream
    {
      id: 8,
      title: "इतिहास - आधुनिक भारत",
      subject: "इतिहास",
      stream: "arts",
      type: "pdf",
      description: "आधुनिक भारतीय इतिहास पर व्यापक अध्ययन सामग्री",
      pages: 80,
      isPremium: false,
      downloadUrl: "#",
    },
    {
      id: 9,
      title: "अंग्रेजी साहित्य - कविता विश्लेषण",
      subject: "अंग्रेजी",
      stream: "arts",
      type: "video",
      description: "प्रमुख कविताओं और साहित्यिक तकनीकों का वीडियो विश्लेषण",
      duration: 150,
      isPremium: true,
      downloadUrl: "#",
    },
    {
      id: 10,
      title: "राजनीति विज्ञान - भारतीय संविधान",
      subject: "राजनीति विज्ञान",
      stream: "arts",
      type: "notes",
      description: "भारतीय संविधान और शासन पर विस्तृत नोट्स",
      pages: 40,
      isPremium: false,
      downloadUrl: "#",
    },

    // Vocational Stream
    {
      id: 11,
      title: "वेब डेवलपमेंट - HTML और CSS",
      subject: "कंप्यूटर साइंस",
      stream: "vocational",
      type: "video",
      description: "HTML और CSS मूल बातों पर पूर्ण ट्यूटोरियल श्रृंखला",
      duration: 300,
      isPremium: false,
      downloadUrl: "#",
    },
    {
      id: 12,
      title: "डिजिटल मार्केटिंग रणनीतियां",
      subject: "मार्केटिंग",
      stream: "vocational",
      type: "pdf",
      description: "आधुनिक डिजिटल मार्केटिंग तकनीकें और केस स्टडी",
      pages: 55,
      isPremium: true,
      downloadUrl: "#",
    },
    {
      id: 13,
      title: "ग्राफिक डिज़ाइन सिद्धांत",
      subject: "डिज़ाइन",
      stream: "vocational",
      type: "link",
      description: "डिज़ाइन सिद्धांतों और उपकरणों पर इंटरैक्टिव कोर्स",
      isPremium: false,
      downloadUrl: "#",
    },
  ],
}

export default function StudyMaterial({ stream, onBack, language }) {
  const [selectedStream, setSelectedStream] = useState(stream || "all")
  const [selectedType, setSelectedType] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const t = translations[language]
  const materials = studyMaterialsData[language]

  const streamOptions = [
    { value: "all", label: t.allStreams },
    { value: "science", label: language === "en" ? "Science" : "विज्ञान" },
    { value: "commerce", label: language === "en" ? "Commerce" : "वाणिज्य" },
    { value: "arts", label: language === "en" ? "Arts" : "कला" },
    { value: "vocational", label: language === "en" ? "Vocational" : "व्यावसायिक" },
  ]

  const typeOptions = [
    { value: "all", label: t.allTypes },
    { value: "pdf", label: t.pdf },
    { value: "video", label: t.video },
    { value: "notes", label: t.notes },
    { value: "link", label: t.link },
    { value: "quiz", label: t.quiz },
  ]

  const filteredMaterials = materials.filter((material) => {
    const matchesStream = selectedStream === "all" || material.stream === selectedStream
    const matchesType = selectedType === "all" || material.type === selectedType
    const matchesSearch =
      material.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      material.subject.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesStream && matchesType && matchesSearch
  })

  const typeIcons = {
    pdf: "📄",
    video: "🎥",
    notes: "📝",
    link: "🔗",
    quiz: "❓",
  }

  const typeColors = {
    pdf: "bg-red-100 text-red-800",
    video: "bg-blue-100 text-blue-800",
    notes: "bg-green-100 text-green-800",
    link: "bg-purple-100 text-purple-800",
    quiz: "bg-orange-100 text-orange-800",
  }

  const getActionButton = (material) => {
    const actions = {
      pdf: t.download,
      video: t.watch,
      notes: t.view,
      link: t.access,
      quiz: t.access,
    }

    return (
      <Button size="sm" onClick={() => window.open(material.downloadUrl, "_blank")}>
        {actions[material.type]}
      </Button>
    )
  }

  const getMetaInfo = (material) => {
    if (material.pages) return `${material.pages} ${t.pages}`
    if (material.duration) return `${material.duration} ${t.minutes}`
    if (material.questions) return `${material.questions} questions`
    return ""
  }

  // Group materials by subject for better organization
  const groupedMaterials = filteredMaterials.reduce((acc, material) => {
    if (!acc[material.subject]) {
      acc[material.subject] = []
    }
    acc[material.subject].push(material)
    return acc
  }, {})

  return (
    <div className="max-w-6xl mx-auto space-y-6">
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

      {/* Filters */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <div className="flex gap-2 flex-wrap">
            <span className="text-sm font-medium text-muted-foreground self-center">{t.filterByStream}:</span>
            {streamOptions.map((option) => (
              <Button
                key={option.value}
                variant={selectedStream === option.value ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedStream(option.value)}
              >
                {option.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <div className="flex gap-2 flex-wrap">
            <span className="text-sm font-medium text-muted-foreground self-center">{t.filterByType}:</span>
            {typeOptions.map((option) => (
              <Button
                key={option.value}
                variant={selectedType === option.value ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedType(option.value)}
              >
                {option.label}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Materials */}
      {Object.keys(groupedMaterials).length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-muted-foreground">{t.noResults}</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-8">
          {Object.entries(groupedMaterials).map(([subject, subjectMaterials]) => (
            <div key={subject} className="space-y-4">
              <h2 className="text-2xl font-bold text-primary">{subject}</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {subjectMaterials.map((material) => (
                  <Card key={material.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <CardTitle className="text-base leading-tight">{material.title}</CardTitle>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge className={typeColors[material.type]}>
                              <span className="mr-1">{typeIcons[material.type]}</span>
                              {t[material.type]}
                            </Badge>
                            {material.isPremium && (
                              <Badge variant="secondary" className="text-xs">
                                {t.premium}
                              </Badge>
                            )}
                            {!material.isPremium && (
                              <Badge variant="outline" className="text-xs">
                                {t.free}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-sm text-muted-foreground leading-relaxed">{material.description}</p>

                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">{getMetaInfo(material)}</span>
                        {getActionButton(material)}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
