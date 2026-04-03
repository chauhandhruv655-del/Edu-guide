"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const translations = {
  en: {
    title: "EduGuide Assistant",
    subtitle: "Ask me anything about careers and education",
    placeholder: "Type your question here...",
    send: "Send",
    close: "Close",
    typing: "Assistant is typing...",
    sampleQuestions: [
      "What are the best engineering colleges in India?",
      "How do I prepare for NEET exam?",
      "What career options are available after Commerce?",
      "Tell me about scholarship opportunities",
    ],
    welcomeMessage:
      "Hello! I'm your EduGuide assistant. How can I help you with your career and education questions today?",
  },
  hi: {
    title: "एडुगाइड सहायक",
    subtitle: "करियर और शिक्षा के बारे में मुझसे कुछ भी पूछें",
    placeholder: "यहाँ अपना प्रश्न टाइप करें...",
    send: "भेजें",
    close: "बंद करें",
    typing: "सहायक टाइप कर रहा है...",
    sampleQuestions: [
      "भारत के सबसे अच्छे इंजीनियरिंग कॉलेज कौन से हैं?",
      "NEET परीक्षा की तैयारी कैसे करूं?",
      "कॉमर्स के बाद कौन से करियर विकल्प उपलब्ध हैं?",
      "छात्रवृत्ति के अवसरों के बारे में बताएं",
    ],
    welcomeMessage:
      "नमस्ते! मैं आपका एडुगाइड सहायक हूं। आज मैं आपके करियर और शिक्षा के प्रश्नों में कैसे मदद कर सकता हूं?",
  },
}

export default function Chatbot({ onClose, language }) {
  const [messages, setMessages] = useState([])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)

  const t = translations[language]
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSend = async () => {
    if (!inputValue.trim()) return

    const userMessage = { id: Date.now(), text: inputValue, sender: "user" }
    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    try {
      const response = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: inputValue }),
      })

      const data = await response.json()

      const botMessage = { id: Date.now() + 1, text: data.reply, sender: "bot" }
      setMessages((prev) => [...prev, botMessage])
    } catch (err) {
      const errorMessage = {
        id: Date.now() + 1,
        text: "⚠️ Error: Unable to connect to AI",
        sender: "bot",
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsTyping(false)
    }
  }

  const handleSampleQuestion = (question) => setInputValue(question)

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md h-96 flex flex-col">
        <CardHeader className="flex-shrink-0">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">{t.title}</CardTitle>
              <p className="text-sm text-muted-foreground">{t.subtitle}</p>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              ✕
            </Button>
          </div>
        </CardHeader>

        <CardContent className="flex-1 flex flex-col space-y-4">
          {/* Messages Area */}
          <div
            className="flex-1 space-y-3 overflow-y-auto pr-2"
            style={{ maxHeight: "300px", minHeight: "200px" }}
          >
            {messages.length === 0 && (
              <>
                <div className="text-sm text-muted-foreground bg-accent/10 p-3 rounded-lg">
                  {t.welcomeMessage}
                </div>

                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground">Sample questions:</p>
                  <div className="space-y-1">
                    {t.sampleQuestions.slice(0, 2).map((question, index) => (
                      <button
                        key={index}
                        onClick={() => handleSampleQuestion(question)}
                        className="w-full text-left text-xs p-2 bg-accent/50 hover:bg-accent/70 rounded text-accent-foreground transition-colors"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg text-sm ${
                    message.sender === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-accent text-accent-foreground"
                  }`}
                  style={{ wordWrap: "break-word", whiteSpace: "pre-wrap" }}
                >
                  {message.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-accent text-accent-foreground p-3 rounded-lg text-sm">
                  {t.typing}
                </div>
              </div>
            )}

            {/* Auto-scroll bottom */}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="flex gap-2 flex-shrink-0">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder={t.placeholder}
              className="flex-1 px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <Button size="sm" onClick={handleSend} disabled={!inputValue.trim() || isTyping}>
              {t.send}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

