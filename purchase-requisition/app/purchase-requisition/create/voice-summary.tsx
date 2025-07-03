"use client"

import { useState, useEffect, useRef } from "react"
import { X, Play, Pause, Volume2, VolumeX } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "./theme-provider"
import { format } from "date-fns"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"

interface VoiceSummaryProps {
  onClose: () => void
  prData: {
    id: string
    department: string
    requestor: string
    date?: Date
    justification: string
    lineItems: any[]
    total: number
  }
}

export function VoiceSummary({ onClose, prData }: VoiceSummaryProps) {
  const { theme } = useTheme()
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentSentence, setCurrentSentence] = useState(0)
  const [language, setLanguage] = useState("en-US")
  const [volume, setVolume] = useState(80)
  const [isMuted, setIsMuted] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [audioFeedback, setAudioFeedback] = useState<string | null>(null)

  // Create audio element
  useEffect(() => {
    audioRef.current = new Audio()
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
      }
    }
  }, [])

  // Generate summary text based on PR data
  const generateSummary = () => {
    const summaries = {
      "en-US": [
        `Purchase Requisition ${prData.id} for ${prData.department} department.`,
        `Requested by ${prData.requestor}.`,
        prData.date ? `Required by ${format(prData.date, "MMMM d, yyyy")}.` : "No required date specified.",
        `Justification: ${prData.justification || "No justification provided."}`,
        `Contains ${prData.lineItems.length} line item${prData.lineItems.length !== 1 ? "s" : ""}.`,
        `Total amount: ${prData.total.toFixed(2)}.`,
        "This requisition is currently in draft status and needs to be submitted for approval.",
      ],
      "es-ES": [
        `Requisición de compra ${prData.id} para el departamento de ${prData.department}.`,
        `Solicitado por ${prData.requestor}.`,
        prData.date
          ? `Requerido para el ${format(prData.date, "d 'de' MMMM 'de' yyyy")}.`
          : "No se especificó fecha requerida.",
        `Justificación: ${prData.justification || "No se proporcionó justificación."}`,
        `Contiene ${prData.lineItems.length} artículo${prData.lineItems.length !== 1 ? "s" : ""}.`,
        `Monto total: ${prData.total.toFixed(2)}.`,
        "Esta requisición está actualmente en estado de borrador y necesita ser enviada para aprobación.",
      ],
      "fr-FR": [
        `Demande d'achat ${prData.id} pour le département ${prData.department}.`,
        `Demandé par ${prData.requestor}.`,
        prData.date ? `Requis pour le ${format(prData.date, "d MMMM yyyy")}.` : "Aucune date requise spécifiée.",
        `Justification: ${prData.justification || "Aucune justification fournie."}`,
        `Contient ${prData.lineItems.length} article${prData.lineItems.length !== 1 ? "s" : ""}.`,
        `Montant total: ${prData.total.toFixed(2)}.`,
        "Cette demande est actuellement à l'état de brouillon et doit être soumise pour approbation.",
      ],
      "hi-IN": [
        `खरीद अनुरोध ${prData.id} ${prData.department} विभाग के लिए।`,
        `${prData.requestor} द्वारा अनुरोधित।`,
        prData.date ? `${format(prData.date, "d MMMM yyyy")} तक आवश्यक।` : "कोई आवश्यक तिथि निर्दिष्ट नहीं।",
        `औचित्य: ${prData.justification || "कोई औचित्य प्रदान नहीं किया गया।"}`,
        `${prData.lineItems.length} लाइन आइटम शामिल हैं।`,
        `कुल राशि: ${prData.total.toFixed(2)}।`,
        "यह अनुरोध वर्तमान में ड्राफ्ट स्थिति में है और अनुमोदन के लिए जमा किया जाना चाहिए।",
      ],
      "ta-IN": [
        `கொள்முதல் கோரிக்கை ${prData.id} ${prData.department} துறைக்காக.`,
        `${prData.requestor} ஆல் கோரப்பட்டது.`,
        prData.date ? `${format(prData.date, "d MMMM yyyy")} அன்று தேவை.` : "தேவையான தேதி குறிப்பிடப்படவில்லை.",
        `நியாயப்படுத்தல்: ${prData.justification || "நியாயப்படுத்தல் எதுவும் வழங்கப்படவில்லை."}`,
        `${prData.lineItems.length} வரி உருப்படிகள் உள்ளன.`,
        `மொத்த தொகை: ${prData.total.toFixed(2)}.`,
        "இந்த கோரிக்கை தற்போது வரைவு நிலையில் உள்ளது மற்றும் ஒப்புதலுக்காக சமர்ப்பிக்கப்பட வேண்டும்.",
      ],
    }

    return summaries[language as keyof typeof summaries] || summaries["en-US"]
  }

  // Simulate audio playback with visual feedback
  useEffect(() => {
    if (isPlaying) {
      const sentences = generateSummary()

      if (currentSentence < sentences.length) {
        // Simulate audio playing with visual feedback
        setAudioFeedback(`Playing audio: "${sentences[currentSentence]}"`)

        const timer = setTimeout(() => {
          setCurrentSentence(currentSentence + 1)
        }, 2000) // Simulate speech timing

        return () => clearTimeout(timer)
      } else {
        setIsPlaying(false)
        setCurrentSentence(0)
        setAudioFeedback(null)
      }
    } else {
      setAudioFeedback(null)
    }
  }, [isPlaying, currentSentence, prData, language])

  const togglePlayback = () => {
    if (isPlaying) {
      setIsPlaying(false)
    } else {
      setIsPlaying(true)
      setCurrentSentence(0)
    }
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
    if (audioRef.current) {
      audioRef.current.muted = !isMuted
    }
  }

  const handleVolumeChange = (value: number[]) => {
    const newVolume = value[0]
    setVolume(newVolume)
    if (audioRef.current) {
      audioRef.current.volume = newVolume / 100
    }
    if (newVolume === 0) {
      setIsMuted(true)
    } else if (isMuted) {
      setIsMuted(false)
    }
  }

  const sentences = generateSummary()

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className={`relative w-full max-w-md rounded-2xl ${theme.cardBg} shadow-xl p-6`}>
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-4 top-4 rounded-full opacity-70 hover:opacity-100"
          onClick={onClose}
        >
          <X className="h-5 w-5" />
        </Button>

        <div className="flex items-center gap-3 mb-6">
          <div className={`p-2 rounded-full ${theme.accentBg}`}>
            <Volume2 className={`h-6 w-6 ${theme.accentText}`} />
          </div>
          <h2 className={`text-xl font-semibold ${theme.primaryText}`}>Voice Summary</h2>
        </div>

        <div className="mb-4">
          <label className={`block text-sm ${theme.secondaryText} mb-2`}>Language</label>
          <Select value={language} onValueChange={setLanguage}>
            <SelectTrigger className={`${theme.inputBg} border-0 ${theme.inputRing}`}>
              <SelectValue placeholder="Select language" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="en-US">English (US)</SelectItem>
              <SelectItem value="es-ES">Español</SelectItem>
              <SelectItem value="fr-FR">Français</SelectItem>
              <SelectItem value="hi-IN">हिन्दी</SelectItem>
              <SelectItem value="ta-IN">தமிழ்</SelectItem>
              <SelectItem value="te-IN">తెలుగు</SelectItem>
              <SelectItem value="bn-IN">বাংলা</SelectItem>
              <SelectItem value="mr-IN">मराठी</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className={`p-4 rounded-xl ${theme.innerCardBg} min-h-[150px] mb-6`}>
          {sentences.map((sentence, index) => (
            <p
              key={index}
              className={`mb-2 ${
                isPlaying && index === currentSentence
                  ? `${theme.accentText} font-medium`
                  : index < currentSentence || !isPlaying
                    ? theme.primaryText
                    : `${theme.secondaryText} opacity-50`
              }`}
            >
              {sentence}
            </p>
          ))}
        </div>

        {audioFeedback && (
          <div className={`p-3 mb-4 rounded-lg ${theme.accentBg} ${theme.accentText} text-sm`}>{audioFeedback}</div>
        )}

        <div className="flex items-center gap-4 mb-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleMute}
            className={`${theme.secondaryButtonBg} rounded-full`}
          >
            {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
          </Button>
          <Slider value={[volume]} min={0} max={100} step={1} onValueChange={handleVolumeChange} className="flex-1" />
        </div>

        <div className="flex justify-center">
          <Button
            onClick={togglePlayback}
            className={`rounded-full h-14 w-14 ${theme.primaryButtonBg} hover:${theme.primaryButtonBgHover}`}
          >
            {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
          </Button>
        </div>
      </div>
    </div>
  )
}
