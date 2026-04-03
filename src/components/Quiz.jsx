"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

const translations = {
  en: {
    title: "Career Assessment Quiz",
    subtitle: "Answer these questions to discover your ideal career stream",
    question: "Question",
    of: "of",
    next: "Next",
    previous: "Previous",
    finish: "Finish Assessment",
    calculating: "Calculating your results...",
    back: "Back to Home", // Added back button text
  },
  hi: {
    title: "करियर मूल्यांकन प्रश्नोत्तरी",
    subtitle: "अपने आदर्श करियर स्ट्रीम की खोज के लिए इन प्रश्नों के उत्तर दें",
    question: "प्रश्न",
    of: "का",
    next: "अगला",
    previous: "पिछला",
    finish: "मूल्यांकन समाप्त करें",
    calculating: "आपके परिणामों की गणना की जा रही है...",
    back: "होम पर वापस जाएं", // Added back button text in Hindi
  },
}

const questions = {
  en: [
    {
      id: 1,
      question: "Which subjects do you find most interesting?",
      options: [
        { text: "Physics, Chemistry, Mathematics", stream: "science", weight: 3 },
        { text: "Economics, Business Studies, Accountancy", stream: "commerce", weight: 3 },
        { text: "History, Literature, Psychology", stream: "arts", weight: 3 },
        { text: "Computer Applications, Graphic Design", stream: "vocational", weight: 3 },
      ],
    },
    {
      id: 2,
      question: "What type of career appeals to you most?",
      options: [
        { text: "Doctor, Engineer, Scientist", stream: "science", weight: 3 },
        { text: "Business Owner, Banker, Chartered Accountant", stream: "commerce", weight: 3 },
        { text: "Teacher, Journalist, Social Worker", stream: "arts", weight: 2 },
        { text: "Web Developer, Digital Marketer, Designer", stream: "vocational", weight: 3 },
      ],
    },
    {
      id: 3,
      question: "How do you prefer to solve problems?",
      options: [
        { text: "Through experiments and logical analysis", stream: "science", weight: 2 },
        { text: "By analyzing data and market trends", stream: "commerce", weight: 2 },
        { text: "Through research and creative thinking", stream: "arts", weight: 2 },
        { text: "Using technology and practical tools", stream: "vocational", weight: 2 },
      ],
    },
    {
      id: 4,
      question: "What motivates you the most?",
      options: [
        { text: "Discovering how things work", stream: "science", weight: 2 },
        { text: "Building wealth and financial success", stream: "commerce", weight: 2 },
        { text: "Making a positive impact on society", stream: "arts", weight: 2 },
        { text: "Creating practical solutions", stream: "vocational", weight: 2 },
      ],
    },
    {
      id: 5,
      question: "Which work environment suits you best?",
      options: [
        { text: "Laboratory or research facility", stream: "science", weight: 2 },
        { text: "Corporate office or business setting", stream: "commerce", weight: 2 },
        { text: "Educational institution or community center", stream: "arts", weight: 2 },
        { text: "Tech company or creative studio", stream: "vocational", weight: 2 },
      ],
    },
  ],
  hi: [
    {
      id: 1,
      question: "आपको कौन से विषय सबसे दिलचस्प लगते हैं?",
      options: [
        { text: "भौतिकी, रसायन, गणित", stream: "science", weight: 3 },
        { text: "अर्थशास्त्र, व्यापारिक अध्ययन, लेखांकन", stream: "commerce", weight: 3 },
        { text: "इतिहास, साहित्य, मनोविज्ञान", stream: "arts", weight: 3 },
        { text: "कंप्यूटर एप्लीकेशन, ग्राफिक डिज़ाइन", stream: "vocational", weight: 3 },
      ],
    },
    {
      id: 2,
      question: "आपको किस प्रकार का करियर सबसे आकर्षक लगता है?",
      options: [
        { text: "डॉक्टर, इंजीनियर, वैज्ञानिक", stream: "science", weight: 3 },
        { text: "व्यापारी, बैंकर, चार्टर्ड अकाउंटेंट", stream: "commerce", weight: 3 },
        { text: "शिक्षक, पत्रकार, समाजसेवी", stream: "arts", weight: 2 },
        { text: "वेब डेवलपर, डिजिटल मार्केटर, डिज़ाइनर", stream: "vocational", weight: 3 },
      ],
    },
    {
      id: 3,
      question: "आप समस्याओं को कैसे हल करना पसंद करते हैं?",
      options: [
        { text: "प्रयोगों और तार्किक विश्लेषण के माध्यम से", stream: "science", weight: 2 },
        { text: "डेटा और बाजार के रुझान का विश्लेषण करके", stream: "commerce", weight: 2 },
        { text: "अनुसंधान और रचनात्मक सोच के माध्यम से", stream: "arts", weight: 2 },
        { text: "प्रौद्योगिकी और व्यावहारिक उपकरणों का उपयोग करके", stream: "vocational", weight: 2 },
      ],
    },
    {
      id: 4,
      question: "आपको सबसे ज्यादा क्या प्रेरित करता है?",
      options: [
        { text: "यह जानना कि चीजें कैसे काम करती हैं", stream: "science", weight: 2 },
        { text: "धन और वित्तीय सफलता का निर्माण", stream: "commerce", weight: 2 },
        { text: "समाज पर सकारात्मक प्रभाव डालना", stream: "arts", weight: 2 },
        { text: "व्यावहारिक समाधान बनाना", stream: "vocational", weight: 2 },
      ],
    },
    {
      id: 5,
      question: "कौन सा कार्य वातावरण आपके लिए सबसे उपयुक्त है?",
      options: [
        { text: "प्रयोगशाला या अनुसंधान सुविधा", stream: "science", weight: 2 },
        { text: "कॉर्पोरेट कार्यालय या व्यापारिक सेटिंग", stream: "commerce", weight: 2 },
        { text: "शैक्षणिक संस्थान या सामुदायिक केंद्र", stream: "arts", weight: 2 },
        { text: "टेक कंपनी या रचनात्मक स्टूडियो", stream: "vocational", weight: 2 },
      ],
    },
  ],
}

export default function Quiz({ onComplete, onBack, language }) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [isCalculating, setIsCalculating] = useState(false)

  const t = translations[language]
  const quizQuestions = questions[language]

  const handleAnswer = (questionId, option) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: option,
    }))
  }

  const calculateResult = () => {
    const streamScores = {
      science: 0,
      commerce: 0,
      arts: 0,
      vocational: 0,
    }

    Object.values(answers).forEach((answer) => {
      streamScores[answer.stream] += answer.weight
    })

    const recommendedStream = Object.entries(streamScores).reduce((a, b) =>
      streamScores[a[0]] > streamScores[b[0]] ? a : b,
    )[0]

    const streamNames = {
      en: {
        science: "Science",
        commerce: "Commerce",
        arts: "Arts & Humanities",
        vocational: "Vocational & Technical",
      },
      hi: {
        science: "विज्ञान",
        commerce: "वाणिज्य",
        arts: "कला और मानविकी",
        vocational: "व्यावसायिक और तकनीकी",
      },
    }

    return {
      stream: recommendedStream,
      streamName: streamNames[language][recommendedStream],
      scores: streamScores,
      totalQuestions: quizQuestions.length,
      answeredQuestions: Object.keys(answers).length,
    }
  }

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleFinish = () => {
    setIsCalculating(true)
    setTimeout(() => {
      const result = calculateResult()
      onComplete(result)
    }, 2000)
  }

  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100
  const currentQ = quizQuestions[currentQuestion]
  const hasAnswered = answers[currentQ.id]
  const isLastQuestion = currentQuestion === quizQuestions.length - 1

  if (isCalculating) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardContent className="p-8 text-center">
            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-lg">{t.calculating}</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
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

      <div className="space-y-2">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>
            {t.question} {currentQuestion + 1} {t.of} {quizQuestions.length}
          </span>
          <span>{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl leading-relaxed">{currentQ.question}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {currentQ.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(currentQ.id, option)}
              className={`w-full p-4 text-left rounded-lg border-2 transition-all hover:border-primary/50 ${
                hasAnswered && answers[currentQ.id].text === option.text
                  ? "border-primary bg-primary/10"
                  : "border-border hover:bg-accent/50"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-4 h-4 rounded-full border-2 ${
                    hasAnswered && answers[currentQ.id].text === option.text
                      ? "border-primary bg-primary"
                      : "border-muted-foreground"
                  }`}
                >
                  {hasAnswered && answers[currentQ.id].text === option.text && (
                    <div className="w-2 h-2 bg-primary-foreground rounded-full m-0.5"></div>
                  )}
                </div>
                <span className="leading-relaxed">{option.text}</span>
              </div>
            </button>
          ))}
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={handlePrevious} disabled={currentQuestion === 0}>
          {t.previous}
        </Button>

        {isLastQuestion ? (
          <Button onClick={handleFinish} disabled={!hasAnswered}>
            {t.finish}
          </Button>
        ) : (
          <Button onClick={handleNext} disabled={!hasAnswered}>
            {t.next}
          </Button>
        )}
      </div>
    </div>
  )
}
