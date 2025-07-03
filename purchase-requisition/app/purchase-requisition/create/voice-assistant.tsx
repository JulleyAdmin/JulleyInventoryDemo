"use client"

import { useState, useEffect, useRef } from "react"
import { Mic, MicOff, X, Sparkles, Volume2, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "./theme-provider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface VoiceAssistantProps {
  onClose: () => void
}

// Available languages
const languages = [
  { code: "en-US", name: "English (US)" },
  { code: "es-ES", name: "Spanish" },
  { code: "fr-FR", name: "French" },
  { code: "de-DE", name: "German" },
  { code: "zh-CN", name: "Chinese (Simplified)" },
  { code: "ja-JP", name: "Japanese" },
  { code: "hi-IN", name: "Hindi" },
  { code: "bn-IN", name: "Bengali" },
  { code: "te-IN", name: "Telugu" },
  { code: "ta-IN", name: "Tamil" },
  { code: "mr-IN", name: "Marathi" },
  { code: "gu-IN", name: "Gujarati" },
  { code: "kn-IN", name: "Kannada" },
  { code: "ml-IN", name: "Malayalam" },
  { code: "pa-IN", name: "Punjabi" },
  { code: "or-IN", name: "Odia" },
]

export function VoiceAssistant({ onClose }: VoiceAssistantProps) {
  const { theme } = useTheme()
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [response, setResponse] = useState("")
  const [visualFeedback, setVisualFeedback] = useState(0)
  const [language, setLanguage] = useState("en-US")
  const [commandHistory, setCommandHistory] = useState<Array<{ command: string; response: string }>>([])
  const animationRef = useRef<number>()

  // Sample voice commands and responses
  const commands = [
    {
      trigger: "create purchase requisition",
      response: "Creating a new purchase requisition. What cost center is this for?",
    },
    {
      trigger: "add line item",
      response: "Adding a new line item to your purchase requisition. What item would you like to add?",
    },
    {
      trigger: "submit for approval",
      response: "Submitting your purchase requisition for approval. Is there anything else you'd like to do?",
    },
    {
      trigger: "show insights",
      response:
        "Based on your purchase history, similar requisitions typically take 3-5 days for approval. Adding vendor recommendations may expedite the process.",
    },
    {
      trigger: "filter by department",
      response: "Filtering requisitions by department. Which department would you like to see?",
    },
  ]

  // Simulate voice recognition
  useEffect(() => {
    if (isListening) {
      const simulatedPhrases = {
        "en-US": [
          "Create a purchase requisition for IT department",
          "Add a new laptop to the line items",
          "Show me insights about this purchase",
          "Submit this for approval",
        ],
        "es-ES": [
          "Crear una requisición de compra para el departamento de TI",
          "Añadir un nuevo portátil a los artículos",
          "Muéstrame información sobre esta compra",
          "Enviar esto para aprobación",
        ],
        "fr-FR": [
          "Créer une demande d'achat pour le département informatique",
          "Ajouter un nouvel ordinateur portable aux articles",
          "Montre-moi des informations sur cet achat",
          "Soumettre pour approbation",
        ],
        "hi-IN": [
          "आईटी विभाग के लिए खरीद अनुरोध बनाएं",
          "आइटम में एक नया लैपटॉप जोड़ें",
          "इस खरीद के बारे में जानकारी दिखाएं",
          "अनुमोदन के लिए प्रस्तुत करें",
        ],
        "ta-IN": [
          "ஐடி துறைக்கான கொள்முதல் கோரிக்கையை உருவாக்கவும்",
          "பொருட்களில் புதிய லேப்டாப்பைச் சேர்க்கவும்",
          "இந்த கொள்முதல் பற்றிய தகவலைக் காட்டு",
          "ஒப்புதலுக்காக சமர்ப்பிக்கவும்",
        ],
      }

      // Default to English if the selected language doesn't have phrases
      const currentLanguagePhrases =
        simulatedPhrases[language as keyof typeof simulatedPhrases] || simulatedPhrases["en-US"]
      const randomPhrase = currentLanguagePhrases[Math.floor(Math.random() * currentLanguagePhrases.length)]

      const typingInterval = setInterval(() => {
        if (transcript.length < randomPhrase.length) {
          setTranscript(randomPhrase.substring(0, transcript.length + 1))
        } else {
          clearInterval(typingInterval)

          // Process command after typing is complete
          setTimeout(() => {
            processCommand(transcript)
            setIsListening(false)
          }, 500)
        }
      }, 50)

      return () => clearInterval(typingInterval)
    }
  }, [isListening, transcript, language])

  // Visual feedback animation
  useEffect(() => {
    if (isListening) {
      const animate = () => {
        setVisualFeedback(Math.min(0.5 + Math.random() * 0.5, 1))
        animationRef.current = requestAnimationFrame(animate)
      }

      animationRef.current = requestAnimationFrame(animate)
      return () => {
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current)
        }
      }
    }
  }, [isListening])

  const processCommand = (text: string) => {
    const lowerText = text.toLowerCase()

    // Find matching command
    for (const command of commands) {
      if (lowerText.includes(command.trigger)) {
        setResponse(command.response)

        // Add to command history
        setCommandHistory((prev) => [
          ...prev,
          {
            command: text,
            response: command.response,
          },
        ])

        // Simulate text-to-speech by showing speaking animation
        setTimeout(() => {
          speakResponse(command.response)
        }, 500)

        return
      }
    }

    // Default response if no command matches
    const defaultResponse =
      "I'm sorry, I didn't understand that command. How can I help you with your purchase requisition?"
    setResponse(defaultResponse)

    // Add to command history
    setCommandHistory((prev) => [
      ...prev,
      {
        command: text,
        response: defaultResponse,
      },
    ])

    speakResponse(defaultResponse)
  }

  const speakResponse = (text: string) => {
    // Simulate speech with a typing effect
    let i = 0
    const typingInterval = setInterval(() => {
      if (i < text.length) {
        i++
      } else {
        clearInterval(typingInterval)
      }
    }, 30)
  }

  const toggleListening = () => {
    if (isListening) {
      setIsListening(false)
    } else {
      setIsListening(true)
      setTranscript("")
      setResponse("")
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div
        className={`relative w-full max-w-md rounded-2xl ${theme.cardBg} shadow-xl p-6 overflow-hidden`}
        style={{
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        }}
      >
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-4 top-4 rounded-full opacity-70 hover:opacity-100"
          onClick={onClose}
        >
          <X className="h-5 w-5" />
        </Button>

        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-full ${theme.accentBg}`}>
              <Sparkles className={`h-6 w-6 ${theme.accentText}`} />
            </div>
            <h2 className={`text-xl font-semibold ${theme.primaryText}`}>Voice Assistant</h2>
          </div>

          <div className="flex items-center gap-2">
            <Globe className={`h-4 w-4 ${theme.secondaryText}`} />
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger className={`w-[140px] ${theme.inputBg} border-0`}>
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent className={theme.popoverBg}>
                {languages.map((lang) => (
                  <SelectItem key={lang.code} value={lang.code}>
                    {lang.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <Tabs defaultValue="assistant" className="mb-4">
          <TabsList className="grid grid-cols-2 w-full">
            <TabsTrigger value="assistant">Assistant</TabsTrigger>
            <TabsTrigger value="history">Command History</TabsTrigger>
          </TabsList>

          <TabsContent value="assistant">
            <div className={`p-4 rounded-xl ${theme.innerCardBg} min-h-[200px] flex flex-col`}>
              {transcript && (
                <div className="mb-4">
                  <p className={`text-sm ${theme.secondaryText} mb-1`}>You said:</p>
                  <p className={`${theme.primaryText} font-medium`}>{transcript}</p>
                </div>
              )}

              {response && (
                <div className="mt-auto">
                  <p className={`text-sm ${theme.secondaryText} mb-1`}>Assistant:</p>
                  <div className="flex items-start gap-2">
                    <Volume2 className={`h-4 w-4 mt-1 ${theme.accentText}`} />
                    <p className={`${theme.primaryText}`}>{response}</p>
                  </div>
                </div>
              )}

              {!transcript && !response && (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <p className={`${theme.secondaryText} mb-2`}>Try saying:</p>
                  <ul className={`text-sm ${theme.primaryText} space-y-1`}>
                    <li>"Create a purchase requisition"</li>
                    <li>"Add a new line item"</li>
                    <li>"Show me insights about this purchase"</li>
                    <li>"Submit this for approval"</li>
                  </ul>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="history">
            <div className={`p-4 rounded-xl ${theme.innerCardBg} min-h-[200px] max-h-[300px] overflow-y-auto`}>
              {commandHistory.length > 0 ? (
                <div className="space-y-4">
                  {commandHistory.map((item, index) => (
                    <div key={index} className={`p-3 rounded-lg ${theme.inputBg}`}>
                      <p className={`text-sm font-medium ${theme.primaryText}`}>You: {item.command}</p>
                      <p className={`text-sm ${theme.secondaryText} mt-1`}>Assistant: {item.response}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex items-center justify-center h-full">
                  <p className={theme.secondaryText}>No command history yet</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>

        <div className="flex justify-center">
          <Button
            onClick={toggleListening}
            className={`rounded-full h-16 w-16 ${
              isListening
                ? `bg-red-500 hover:bg-red-600 text-white`
                : `${theme.primaryButtonBg} hover:${theme.primaryButtonBgHover}`
            }`}
            style={{
              transform: isListening ? `scale(${visualFeedback})` : "scale(1)",
              transition: "transform 0.1s ease-in-out",
            }}
          >
            {isListening ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
          </Button>
        </div>
      </div>
    </div>
  )
}
