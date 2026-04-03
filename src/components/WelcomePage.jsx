"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const translations = {
  en: {
    welcome: "Welcome to EduGuide",
    subtitle: "Your personalized career and education guidance platform",
    description:
      "Discover your ideal career path through our comprehensive assessment and get personalized recommendations for courses, colleges, and study materials.",
    startQuiz: "Start Career Assessment",
    features: {
      title: "What we offer",
      items: [
        "Personalized career assessment",
        "Course and career mapping",
        "Government college recommendations",
        "Study materials and resources",
        "Timeline for important dates",
      ],
    },
  },
  hi: {
    welcome: "एडुगाइड में आपका स्वागत है",
    subtitle: "आपका व्यक्तिगत करियर और शिक्षा मार्गदर्शन प्लेटफॉर्म",
    description:
      "हमारे व्यापक मूल्यांकन के माध्यम से अपना आदर्श करियर पथ खोजें और पाठ्यक्रमों, कॉलेजों और अध्ययन सामग्री के लिए व्यक्तिगत सिफारिशें प्राप्त करें।",
    startQuiz: "करियर मूल्यांकन शुरू करें",
    features: {
      title: "हम क्या प्रदान करते हैं",
      items: [
        "व्यक्तिगत करियर मूल्यांकन",
        "पाठ्यक्रम और करियर मैपिंग",
        "सरकारी कॉलेज की सिफारिशें",
        "अध्ययन सामग्री और संसाधन",
        "महत्वपूर्ण तिथियों की समयसीमा",
      ],
    },
  },
}

export default function WelcomePage({ onStartQuiz, language }) {
  const t = translations[language]

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-foreground">{t.welcome}</h1>
        <p className="text-xl text-muted-foreground">{t.subtitle}</p>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">{t.description}</p>
      </div>

      <div className="flex justify-center">
        <Button onClick={onStartQuiz} size="lg" className="text-lg px-8 py-6">
          {t.startQuiz}
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t.features.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {t.features.items.map((feature, index) => (
              <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-accent/10">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-foreground">{feature}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
