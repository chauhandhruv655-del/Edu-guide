"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const translations = {
  en: {
    title: "Your Personalized Dashboard",
    recommendedStream: "Recommended Career Stream",
    congratulations: "Congratulations!",
    recommendation: "Based on your assessment, we recommend the",
    stream: "stream for you.",
    description: "This stream aligns with your interests, skills, and career aspirations.",
    exploreOptions: "Explore Your Options",
    courseMapping: "Course → Career Mapping",
    courseMappingDesc: "Discover courses and their career opportunities",
    colleges: "Nearby Government Colleges",
    collegesDesc: "Find government colleges with your preferred courses",
    studyMaterial: "Study Materials",
    studyMaterialDesc: "Access subject-wise notes and resources",
    timeline: "Important Timeline",
    timelineDesc: "Key dates for admissions and entrance exams",
    yourScores: "Your Assessment Scores",
    retakeQuiz: "Retake Assessment",
    streamDescriptions: {
      science:
        "Perfect for analytical minds who love discovery, experimentation, and solving complex problems through scientific methods.",
      commerce: "Ideal for business-minded individuals interested in finance, economics, and entrepreneurship.",
      arts: "Great for creative and socially conscious individuals who want to make a positive impact through humanities and social sciences.",
      vocational: "Excellent for practical learners who prefer hands-on skills and technology-driven careers.",
    },
  },
  hi: {
    title: "आपका व्यक्तिगत डैशबोर्ड",
    recommendedStream: "अनुशंसित करियर स्ट्रीम",
    congratulations: "बधाई हो!",
    recommendation: "आपके मूल्यांकन के आधार पर, हम आपके लिए",
    stream: "स्ट्रीम की सिफारिश करते हैं।",
    description: "यह स्ट्रीम आपकी रुचियों, कौशल और करियर की आकांक्षाओं के साथ मेल खाती है।",
    exploreOptions: "अपने विकल्प देखें",
    courseMapping: "पाठ्यक्रम → करियर मैपिंग",
    courseMappingDesc: "पाठ्यक्रमों और उनके करियर अवसरों की खोज करें",
    colleges: "नजदीकी सरकारी कॉलेज",
    collegesDesc: "अपने पसंदीदा पाठ्यक्रमों के साथ सरकारी कॉलेज खोजें",
    studyMaterial: "अध्ययन सामग्री",
    studyMaterialDesc: "विषयवार नोट्स और संसाधनों तक पहुंच",
    timeline: "महत्वपूर्ण समयसीमा",
    timelineDesc: "प्रवेश और प्रवेश परीक्षाओं की मुख्य तिथियां",
    yourScores: "आपके मूल्यांकन स्कोर",
    retakeQuiz: "मूल्यांकन दोबारा लें",
    streamDescriptions: {
      science: "विश्लेषणात्मक दिमाग के लिए आदर्श जो खोज, प्रयोग और वैज्ञानिक तरीकों से जटिल समस्याओं को हल करना पसंद करते हैं।",
      commerce: "व्यापारिक सोच वाले व्यक्तियों के लिए आदर्श जो वित्त, अर्थशास्त्र और उद्यमिता में रुचि रखते हैं।",
      arts: "रचनात्मक और सामाजिक रूप से जागरूक व्यक्तियों के लिए बेहतरीन जो मानविकी और सामाजिक विज्ञान के माध्यम से सकारात्मक प्रभाव डालना चाहते हैं।",
      vocational: "व्यावहारिक शिक्षार्थियों के लिए उत्कृष्ट जो व्यावहारिक कौशल और प्रौद्योगिकी-संचालित करियर पसंद करते हैं।",
    },
  },
}

export default function Dashboard({ quizResult, onNavigate, language }) {
  const t = translations[language]

  if (!quizResult) {
    return (
      <div className="max-w-4xl mx-auto text-center">
        <Card>
          <CardContent className="p-8">
            <p className="text-lg text-muted-foreground">
              {language === "en"
                ? "Please take the assessment first to see your dashboard."
                : "कृपया अपना डैशबोर्ड देखने के लिए पहले मूल्यांकन करें।"}
            </p>
            <Button onClick={() => onNavigate("quiz")} className="mt-4">
              {language === "en" ? "Take Assessment" : "मूल्यांकन करें"}
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const streamColors = {
    science: "bg-blue-50 border-blue-200 text-blue-800",
    commerce: "bg-green-50 border-green-200 text-green-800",
    arts: "bg-purple-50 border-purple-200 text-purple-800",
    vocational: "bg-orange-50 border-orange-200 text-orange-800",
  }

  const streamIcons = {
    science: "🔬",
    commerce: "💼",
    arts: "🎨",
    vocational: "⚙️",
  }

  const navigationOptions = [
    {
      key: "courses",
      title: t.courseMapping,
      description: t.courseMappingDesc,
      icon: "📚",
      color: "bg-blue-500 hover:bg-blue-600",
    },
    {
      key: "colleges",
      title: t.colleges,
      description: t.collegesDesc,
      icon: "🏫",
      color: "bg-green-500 hover:bg-green-600",
    },
    {
      key: "study-material",
      title: t.studyMaterial,
      description: t.studyMaterialDesc,
      icon: "📖",
      color: "bg-purple-500 hover:bg-purple-600",
    },
    {
      key: "timeline",
      title: t.timeline,
      description: t.timelineDesc,
      icon: "📅",
      color: "bg-orange-500 hover:bg-orange-600",
    },
  ]

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">{t.title}</h1>
      </div>

      {/* Recommendation Card */}
      <Card className="border-2 border-primary/20">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl text-primary">{t.congratulations}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center space-y-4">
            <div
              className={`inline-flex items-center gap-3 px-6 py-3 rounded-full border-2 ${streamColors[quizResult.stream]}`}
            >
              <span className="text-2xl">{streamIcons[quizResult.stream]}</span>
              <span className="text-xl font-semibold">{quizResult.streamName}</span>
            </div>

            <p className="text-lg">
              {t.recommendation} <strong>{quizResult.streamName}</strong> {t.stream}
            </p>

            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {t.streamDescriptions[quizResult.stream]}
            </p>
          </div>

          {/* Assessment Scores */}
          <div className="bg-accent/10 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4 text-center">{t.yourScores}</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(quizResult.scores).map(([stream, score]) => {
                const streamNames = {
                  en: { science: "Science", commerce: "Commerce", arts: "Arts", vocational: "Vocational" },
                  hi: { science: "विज्ञान", commerce: "वाणिज्य", arts: "कला", vocational: "व्यावसायिक" },
                }

                return (
                  <div key={stream} className="text-center">
                    <div className="text-2xl mb-1">{streamIcons[stream]}</div>
                    <div className="text-sm text-muted-foreground mb-1">{streamNames[language][stream]}</div>
                    <div className="text-lg font-bold text-primary">{score}</div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="text-center">
            <Button variant="outline" onClick={() => onNavigate("quiz")}>
              {t.retakeQuiz}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Navigation Options */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-center">{t.exploreOptions}</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {navigationOptions.map((option) => (
            <Card key={option.key} className="hover:shadow-lg transition-shadow cursor-pointer group">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div
                    className={`p-3 rounded-lg text-white ${option.color} group-hover:scale-110 transition-transform`}
                  >
                    <span className="text-2xl">{option.icon}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-2">{option.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">{option.description}</p>
                    <Button onClick={() => onNavigate(option.key)} className="w-full">
                      {language === "en" ? "Explore" : "देखें"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
