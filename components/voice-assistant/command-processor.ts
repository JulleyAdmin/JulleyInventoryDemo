export function processCommand(command: string, language: string): string {
  // Convert command to lowercase for easier matching
  const lowerCommand = command.toLowerCase()

  // English commands
  if (language.startsWith("en")) {
    if (lowerCommand.includes("purchase requisition") || lowerCommand.includes("create requisition")) {
      return "Creating a new purchase requisition. Please provide the details."
    }

    if (lowerCommand.includes("line item") || lowerCommand.includes("add item")) {
      return "Adding a new line item to your purchase requisition."
    }

    if (lowerCommand.includes("insights") || lowerCommand.includes("about this purchase")) {
      return "Here are the insights for this purchase: Total value is ₹145,000. Expected delivery is in 5 days. This vendor has a 98% on-time delivery rate."
    }

    if (lowerCommand.includes("submit") || lowerCommand.includes("approval")) {
      return "Your purchase requisition has been submitted for approval. You'll be notified when it's approved."
    }

    return "I'm sorry, I didn't understand that command. Please try again."
  }

  // Hindi commands
  if (language.startsWith("hi")) {
    if (lowerCommand.includes("खरीद अनुरोध") || lowerCommand.includes("बनाएं")) {
      return "नया खरीद अनुरोध बना रहा हूं। कृपया विवरण प्रदान करें।"
    }

    if (lowerCommand.includes("लाइन आइटम") || lowerCommand.includes("जोड़ें")) {
      return "आपके खरीद अनुरोध में एक नई लाइन आइटम जोड़ रहा हूं।"
    }

    if (lowerCommand.includes("जानकारी") || lowerCommand.includes("इस खरीद")) {
      return "इस खरीद के लिए जानकारी: कुल मूल्य ₹145,000 है। अपेक्षित डिलीवरी 5 दिनों में है। इस विक्रेता का समय पर डिलीवरी दर 98% है।"
    }

    if (lowerCommand.includes("प्रस्तुत") || lowerCommand.includes("अनुमोदन")) {
      return "आपका खरीद अनुरोध अनुमोदन के लिए प्रस्तुत किया गया है। अनुमोदित होने पर आपको सूचित किया जाएगा।"
    }

    return "क्षमा करें, मैं उस आदेश को नहीं समझा। कृपया पुनः प्रयास करें।"
  }

  // Tamil commands
  if (language.startsWith("ta")) {
    if (lowerCommand.includes("கொள்முதல்") || lowerCommand.includes("உருவாக்கவும்")) {
      return "புதிய கொள்முதல் கோரிக்கையை உருவாக்குகிறேன். விவரங்களை வழங்கவும்."
    }

    if (lowerCommand.includes("வரி உருப்படி") || lowerCommand.includes("சேர்க்கவும்")) {
      return "உங்கள் கொள்முதல் கோரிக்கையில் புதிய வரி உருப்படியைச் சேர்க்கிறேன்."
    }

    if (lowerCommand.includes("நுண்ணறிவு") || lowerCommand.includes("கொள்முதல் பற்றிய")) {
      return "இந்த கொள்முதலுக்கான நுண்ணறிவுகள்: மொத்த மதிப்பு ₹145,000. எதிர்பார்க்கப்படும் டெலிவரி 5 நாட்களில். இந்த விற்பனையாளரின் உரிய நேரத்தில் டெலிவரி விகிதம் 98%."
    }

    if (lowerCommand.includes("சமர்ப்பிக்கவும்") || lowerCommand.includes("ஒப்புதலுக்காக")) {
      return "உங்கள் கொள்முதல் கோரிக்கை ஒப்புதலுக்காக சமர்ப்பிக்கப்பட்டுள்ளது. அது ஒப்புதல் அளிக்கப்பட்டதும் உங்களுக்கு அறிவிக்கப்படும்."
    }

    return "மன்னிக்கவும், எனக்கு அந்த கட்டளை புரியவில்லை. தயவுசெய்து மீண்டும் முயற்சிக்கவும்."
  }

  // Default fallback for other languages
  return "I'm sorry, I didn't understand that command. Please try again."
}
