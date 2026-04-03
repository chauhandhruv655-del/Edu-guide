"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const translations = {
  en: {
    title: "Course → Career Mapping",
    subtitle: "Explore courses and their career opportunities",
    allStreams: "All Streams",
    duration: "Duration",
    years: "years",
    year: "year",
    careerOptions: "Career Options",
    bookmark: "Bookmark",
    bookmarked: "Bookmarked",
    searchPlaceholder: "Search courses...",
    noResults: "No courses found matching your search.",
    filterByStream: "Filter by Stream",
    back: "Back to Dashboard", // Added back button text
  },
  hi: {
    title: "पाठ्यक्रम → करियर मैपिंग",
    subtitle: "पाठ्यक्रमों और उनके करियर अवसरों की खोज करें",
    allStreams: "सभी स्ट्रीम",
    duration: "अवधि",
    years: "वर्ष",
    year: "वर्ष",
    careerOptions: "करियर विकल्प",
    bookmark: "बुकमार्क करें",
    bookmarked: "बुकमार्क किया गया",
    searchPlaceholder: "पाठ्यक्रम खोजें...",
    noResults: "आपकी खोज से मेल खाने वाला कोई पाठ्यक्रम नहीं मिला।",
    filterByStream: "स्ट्रीम के अनुसार फ़िल्टर करें",
    back: "डैशबोर्ड पर वापस जाएं", // Added back button text in Hindi
  },
}

const coursesData = {
  en: [
    {
      id: 1,
      name: "Bachelor of Technology (B.Tech)",
      stream: "science",
      duration: 4,
      description: "Engineering degree with specializations in various fields",
      careers: ["Software Engineer", "Mechanical Engineer", "Civil Engineer", "Electronics Engineer"],
      eligibility: "12th with PCM, JEE Main/Advanced",
    },
    {
      id: 2,
      name: "Bachelor of Medicine (MBBS)",
      stream: "science",
      duration: 5.5,
      description: "Medical degree to become a doctor",
      careers: ["Doctor", "Surgeon", "Medical Researcher", "Healthcare Administrator"],
      eligibility: "12th with PCB, NEET",
    },
    {
      id: 3,
      name: "Bachelor of Science (B.Sc)",
      stream: "science",
      duration: 3,
      description: "Science degree in various specializations",
      careers: ["Research Scientist", "Lab Technician", "Quality Analyst", "Science Teacher"],
      eligibility: "12th with Science subjects",
    },
    {
      id: 4,
      name: "Bachelor of Commerce (B.Com)",
      stream: "commerce",
      duration: 3,
      description: "Commerce degree focusing on business and finance",
      careers: ["Accountant", "Financial Analyst", "Tax Consultant", "Business Analyst"],
      eligibility: "12th with Commerce/Any stream",
    },
    {
      id: 5,
      name: "Bachelor of Business Administration (BBA)",
      stream: "commerce",
      duration: 3,
      description: "Management degree for business leadership",
      careers: ["Business Manager", "Marketing Executive", "HR Manager", "Entrepreneur"],
      eligibility: "12th with any stream",
    },
    {
      id: 6,
      name: "Chartered Accountancy (CA)",
      stream: "commerce",
      duration: 4,
      description: "Professional accounting qualification",
      careers: ["Chartered Accountant", "Financial Advisor", "Audit Manager", "Tax Expert"],
      eligibility: "12th with Commerce, CA Foundation",
    },
    {
      id: 7,
      name: "Bachelor of Arts (B.A)",
      stream: "arts",
      duration: 3,
      description: "Liberal arts degree with various specializations",
      careers: ["Teacher", "Journalist", "Social Worker", "Content Writer"],
      eligibility: "12th with any stream",
    },
    {
      id: 8,
      name: "Bachelor of Social Work (BSW)",
      stream: "arts",
      duration: 3,
      description: "Degree focused on social service and community work",
      careers: ["Social Worker", "NGO Manager", "Community Developer", "Counselor"],
      eligibility: "12th with any stream",
    },
    {
      id: 9,
      name: "Bachelor of Computer Applications (BCA)",
      stream: "vocational",
      duration: 3,
      description: "Computer applications and programming degree",
      careers: ["Software Developer", "Web Designer", "System Analyst", "Database Administrator"],
      eligibility: "12th with Mathematics",
    },
    {
      id: 10,
      name: "Diploma in Digital Marketing",
      stream: "vocational",
      duration: 1,
      description: "Specialized course in digital marketing strategies",
      careers: ["Digital Marketer", "SEO Specialist", "Social Media Manager", "Content Strategist"],
      eligibility: "12th with any stream",
    },
  ],
  hi: [
    {
      id: 1,
      name: "बैचलर ऑफ टेक्नोलॉजी (बी.टेक)",
      stream: "science",
      duration: 4,
      description: "विभिन्न क्षेत्रों में विशेषज्ञता के साथ इंजीनियरिंग डिग्री",
      careers: ["सॉफ्टवेयर इंजीनियर", "मैकेनिकल इंजीनियर", "सिविल इंजीनियर", "इलेक्ट्रॉनिक्स इंजीनियर"],
      eligibility: "PCM के साथ 12वीं, JEE मुख्य/एडवांस्ड",
    },
    {
      id: 2,
      name: "बैचलर ऑफ मेडिसिन (MBBS)",
      stream: "science",
      duration: 5.5,
      description: "डॉक्टर बनने के लिए मेडिकल डिग्री",
      careers: ["डॉक्टर", "सर्जन", "मेडिकल रिसर्चर", "हेल्थकेयर एडमिनिस्ट्रेटर"],
      eligibility: "PCB के साथ 12वीं, NEET",
    },
    {
      id: 3,
      name: "बैचलर ऑफ साइंस (बी.एससी)",
      stream: "science",
      duration: 3,
      description: "विभिन्न विशेषज्ञताओं में विज्ञान डिग्री",
      careers: ["अनुसंधान वैज्ञानिक", "लैब तकनीशियन", "गुणवत्ता विश्लेषक", "विज्ञान शिक्षक"],
      eligibility: "विज्ञान विषयों के साथ 12वीं",
    },
    {
      id: 4,
      name: "बैचलर ऑफ कॉमर्स (बी.कॉम)",
      stream: "commerce",
      duration: 3,
      description: "व्यापार और वित्त पर केंद्रित वाणिज्य डिग्री",
      careers: ["अकाउंटेंट", "वित्तीय विश्लेषक", "कर सलाहकार", "व्यापार विश्लेषक"],
      eligibility: "वाणिज्य/किसी भी स्ट्रीम के साथ 12वीं",
    },
    {
      id: 5,
      name: "बैचलर ऑफ बिजनेस एडमिनिस्ट्रेशन (BBA)",
      stream: "commerce",
      duration: 3,
      description: "व्यापारिक नेतृत्व के लिए प्रबंधन डिग्री",
      careers: ["व्यापार प्रबंधक", "मार्केटिंग एक्जीक्यूटिव", "HR प्रबंधक", "उद्यमी"],
      eligibility: "किसी भी स्ट्रीम के साथ 12वीं",
    },
    {
      id: 6,
      name: "चार्टर्ड अकाउंटेंसी (CA)",
      stream: "commerce",
      duration: 4,
      description: "पेशेवर लेखांकन योग्यता",
      careers: ["चार्टर्ड अकाउंटेंट", "वित्तीय सलाहकार", "ऑडिट मैनेजर", "कर विशेषज्ञ"],
      eligibility: "वाणिज्य के साथ 12वीं, CA फाउंडेशन",
    },
    {
      id: 7,
      name: "बैचलर ऑफ आर्ट्स (बी.ए)",
      stream: "arts",
      duration: 3,
      description: "विभिन्न विशेषज्ञताओं के साथ उदार कला डिग्री",
      careers: ["शिक्षक", "पत्रकार", "समाजसेवी", "कंटेंट राइटर"],
      eligibility: "किसी भी स्ट्रीम के साथ 12वीं",
    },
    {
      id: 8,
      name: "बैचलर ऑफ सोशल वर्क (BSW)",
      stream: "arts",
      duration: 3,
      description: "सामाजिक सेवा और सामुदायिक कार्य पर केंद्रित डिग्री",
      careers: ["समाजसेवी", "NGO प्रबंधक", "सामुदायिक विकासकर्ता", "परामर्शदाता"],
      eligibility: "किसी भी स्ट्रीम के साथ 12वीं",
    },
    {
      id: 9,
      name: "बैचलर ऑफ कंप्यूटर एप्लीकेशन (BCA)",
      stream: "vocational",
      duration: 3,
      description: "कंप्यूटर एप्लीकेशन और प्रोग्रामिंग डिग्री",
      careers: ["सॉफ्टवेयर डेवलपर", "वेब डिज़ाइनर", "सिस्टम एनालिस्ट", "डेटाबेस एडमिनिस्ट्रेटर"],
      eligibility: "गणित के साथ 12वीं",
    },
    {
      id: 10,
      name: "डिजिटल मार्केटिंग में डिप्लोमा",
      stream: "vocational",
      duration: 1,
      description: "डिजिटल मार्केटिंग रणनीतियों में विशेष पाठ्यक्रम",
      careers: ["डिजिटल मार्केटर", "SEO विशेषज्ञ", "सोशल मीडिया मैनेजर", "कंटेंट रणनीतिकार"],
      eligibility: "किसी भी स्ट्रीम के साथ 12वीं",
    },
  ],
}

export default function CourseMapping({ stream, onBookmark, bookmarkedCourses, onBack, language }) {
  const [selectedStream, setSelectedStream] = useState(stream || "all")
  const [searchTerm, setSearchTerm] = useState("")

  const t = translations[language]
  const courses = coursesData[language]

  const streamOptions = [
    { value: "all", label: t.allStreams },
    { value: "science", label: language === "en" ? "Science" : "विज्ञान" },
    { value: "commerce", label: language === "en" ? "Commerce" : "वाणिज्य" },
    { value: "arts", label: language === "en" ? "Arts" : "कला" },
    { value: "vocational", label: language === "en" ? "Vocational" : "व्यावसायिक" },
  ]

  const filteredCourses = courses.filter((course) => {
    const matchesStream = selectedStream === "all" || course.stream === selectedStream
    const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesStream && matchesSearch
  })

  const isBookmarked = (courseId) => {
    return bookmarkedCourses.some((course) => course.id === courseId)
  }

  const handleBookmark = (course) => {
    if (!isBookmarked(course.id)) {
      onBookmark(course)
    }
  }

  const streamColors = {
    science: "bg-blue-100 text-blue-800",
    commerce: "bg-green-100 text-green-800",
    arts: "bg-purple-100 text-purple-800",
    vocational: "bg-orange-100 text-orange-800",
  }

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
        <div className="flex gap-2 flex-wrap">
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

      {/* Courses Grid */}
      {filteredCourses.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-muted-foreground">{t.noResults}</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {filteredCourses.map((course) => (
            <Card key={course.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-lg leading-tight">{course.name}</CardTitle>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge className={streamColors[course.stream]}>
                        {streamOptions.find((s) => s.value === course.stream)?.label}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {course.duration} {course.duration === 1 ? t.year : t.years}
                      </span>
                    </div>
                  </div>
                  <Button
                    variant={isBookmarked(course.id) ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleBookmark(course)}
                    disabled={isBookmarked(course.id)}
                  >
                    {isBookmarked(course.id) ? t.bookmarked : t.bookmark}
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">{course.description}</p>

                <div>
                  <h4 className="font-semibold mb-2">{t.careerOptions}</h4>
                  <div className="flex flex-wrap gap-2">
                    {course.careers.map((career, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {career}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="text-xs text-muted-foreground pt-2 border-t">
                  <strong>{language === "en" ? "Eligibility:" : "पात्रता:"}</strong> {course.eligibility}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
