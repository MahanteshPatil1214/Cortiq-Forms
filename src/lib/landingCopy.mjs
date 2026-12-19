export function heroCopy(lang) {
  if (lang === "hi") {
    return {
      lead: "फ़ॉर्म जो ",
      emphasis: "बातचीत जैसे लगें।",
      tail: "",
      sub: "एक बार में एक सवाल। जिस भाषा में लोग सोचते हैं। उन फ़ोन के लिए जो हर किसी के पास हो।",
      hint: "खुद आज़माएँ — 20 सेकंड",
    }
  }

  return {
    lead: "Forms that feel like a ",
    emphasis: "conversation.",
    tail: "",
    sub: "One question at a time. In the language people think in. Built for the phones people actually have.",
    hint: "Try it — 20 seconds",
  }
}

export function langForText(text) {
  if (/[\u0B80-\u0BFF]/.test(text)) return "ta"
  if (/[\u0980-\u09FF]/.test(text)) return "bn"
  if (text === "तुमचे नाव काय?") return "mr"
  if (/[\u0900-\u097F]/.test(text)) return "hi"
  return "en"
}

export function marqueeItems() {
  return [
    "What's your name?",
    "आपका नाम क्या है?",
    "உங்கள் பெயர் என்ன?",
    "আপনার নাম কি?",
    "तुमचे नाव काय?",
    "How did you find us?",
    "एक बार में एक सवाल",
  ]
}
