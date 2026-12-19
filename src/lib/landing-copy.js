export const FORM_IDS = ["feedback", "rsvp", "admission", "survey"]

export function formFromParam(value) {
  return FORM_IDS.includes(value) ? value : "feedback"
}

const FOOTER = {
  brand: "Cortiq Forms",
  brandLine: "Forms that ask one question at a time. Made in India, for how India fills forms.",
  product: "Product",
  start: "Start a form",
  myForms: "My forms",
  why: "Why one at a time",
  language: "Language",
  english: "English",
  hindi: "हिन्दी",
  legal: "Legal",
  privacy: "Privacy policy",
  terms: "Terms of use",
  copyright: "© 2026 Cortiq. All rights reserved.",
  location: "Forms and answers stored in Mumbai, India.",
  mark: "Cortiq Forms",
}

const COPY = {
  en: {
    heading: ["What do you", "want to ask?"],
    sub: "Pick one, try the form on the right, then make it yours.",
    chips: ["Feedback", "RSVP", "Admission", "Survey"],
    cta: "Build this form",
    done: "Done. Just two questions.",
    again: "Play again",
    top: "Start a form",
    nav: "Why one at a time",
    compare: {
      title: "Nobody finishes 31 questions.",
      wallLabel: "Question 14 of 31",
      calm: "Just this one.",
      calmNote: "The next appears when you answer. Nothing else on the screen.",
    },
    bento: {
      title: "Made for where forms travel here.",
      bubble: "Diwali get-together: will you come? Tap to answer, takes 10 seconds.",
      link: "/f/diwali",
      shareTitle: "Shared where people already talk.",
      shareBody: "One tap sends your form to WhatsApp. No app, no login to answer.",
      scripts: [
        { text: "नमस्ते", lang: "hi" },
        { text: "வணக்கம்", lang: "ta" },
        { text: "নমস্কার", lang: "bn" },
      ],
      languageTitle: "Ask in the language they think in.",
      languageBody: "Hindi, Tamil, Bengali and more, set in fonts that render properly.",
      pageWeight: "Weight of a form page",
      lightTitle: "Light on data.",
      lightBody: "Built for shared phones and slow networks.",
      mumbaiTitle: "Stored in Mumbai.",
      mumbaiBody: "Forms and answers stay in an Indian data centre.",
    },
    closing: "Ask your first question.",
    footer: FOOTER,
    forms: [
      {
        id: "feedback",
        title: "Class feedback",
        questions: [
          {
            prompt: "How was today’s session?",
            options: ["Loved it", "It was okay", "Needs work"],
          },
          {
            prompt: "Was the pace right?",
            options: ["Too fast", "Just right", "Too slow"],
          },
        ],
      },
      {
        id: "rsvp",
        title: "Diwali get-together",
        questions: [
          {
            prompt: "Will you come?",
            options: ["Yes, count me in", "Maybe", "Can’t make it"],
          },
          {
            prompt: "How many of you?",
            options: ["Just me", "Two", "Three or more"],
          },
        ],
      },
      {
        id: "admission",
        title: "Admission enquiry",
        questions: [
          {
            prompt: "Which class?",
            options: ["Nursery to KG", "1 to 5", "6 to 10"],
          },
          {
            prompt: "Best time to call?",
            options: ["Morning", "Afternoon", "Evening"],
          },
        ],
      },
      {
        id: "survey",
        title: "Quick survey",
        questions: [
          {
            prompt: "How often do you order online?",
            options: ["Weekly", "Monthly", "Rarely"],
          },
          {
            prompt: "What matters most?",
            options: ["Price", "Speed", "Trust"],
          },
        ],
      },
    ],
  },
  hi: {
    heading: ["आप क्या", "पूछना चाहते हैं?"],
    sub: "एक चुनिए, दाईं ओर फ़ॉर्म आज़माइए, फिर अपना बनाइए।",
    chips: ["फ़ीडबैक", "न्योता", "प्रवेश", "सर्वे"],
    cta: "यह फ़ॉर्म बनाएँ",
    done: "हो गया। बस दो सवाल थे।",
    again: "फिर से",
    top: "फ़ॉर्म बनाएँ",
    nav: "एक बार में क्यों",
    compare: {
      title: "31 सवाल कोई नहीं पूरा करता।",
      wallLabel: "सवाल 14 का 31",
      calm: "बस यही एक।",
      calmNote: "जवाब देते ही अगला सवाल आता है। स्क्रीन पर और कुछ नहीं।",
    },
    bento: {
      title: "यहाँ फ़ॉर्म जहाँ जाते हैं, उसके लिए बना।",
      bubble: "दिवाली मिलन: आप आएँगे? टैप करें, 10 सेकंड लगेंगे।",
      link: "/f/diwali",
      shareTitle: "जहाँ लोग पहले से बात करते हैं, वहीं शेयर करें।",
      shareBody: "एक टैप में फ़ॉर्म व्हाट्सऐप पर भेजें। जवाब देने के लिए ऐप या लॉगिन नहीं।",
      scripts: [
        { text: "नमस्ते", lang: "hi" },
        { text: "வணக்கம்", lang: "ta" },
        { text: "নমস্কার", lang: "bn" },
      ],
      languageTitle: "जिस भाषा में वे सोचते हैं, उसी में पूछें।",
      languageBody: "हिन्दी, तमिल, बंगाली और और — सही फ़ॉन्ट में।",
      pageWeight: "फ़ॉर्म पेज का वज़न",
      lightTitle: "कम डेटा में चलता है।",
      lightBody: "शेयर किए फ़ोन और धीमे नेटवर्क के लिए।",
      mumbaiTitle: "मुंबई में रखा गया।",
      mumbaiBody: "फ़ॉर्म और जवाब भारतीय डेटा सेंटर में रहते हैं।",
    },
    closing: "पहला सवाल पूछिए।",
    footer: FOOTER,
    forms: [
      {
        id: "feedback",
        title: "क्लास फ़ीडबैक",
        questions: [
          {
            prompt: "आज का सेशन कैसा रहा?",
            options: ["बहुत अच्छा", "ठीक-ठाक", "सुधार चाहिए"],
          },
          {
            prompt: "गति कैसी थी?",
            options: ["तेज़", "सही", "धीमी"],
          },
        ],
      },
      {
        id: "rsvp",
        title: "दिवाली मिलन",
        questions: [
          {
            prompt: "आप आएँगे?",
            options: ["हाँ, गिन लीजिए", "शायद", "नहीं आ पाऊँगा"],
          },
          {
            prompt: "कितने लोग?",
            options: ["अकेला", "दो", "तीन या ज़्यादा"],
          },
        ],
      },
      {
        id: "admission",
        title: "प्रवेश पूछताछ",
        questions: [
          {
            prompt: "कौन सी कक्षा?",
            options: ["नर्सरी से केजी", "1 से 5", "6 से 10"],
          },
          {
            prompt: "कॉल का सही समय?",
            options: ["सुबह", "दोपहर", "शाम"],
          },
        ],
      },
      {
        id: "survey",
        title: "छोटा सर्वे",
        questions: [
          {
            prompt: "ऑनलाइन कितनी बार मँगाते हैं?",
            options: ["हर हफ़्ते", "हर महीने", "कभी-कभी"],
          },
          {
            prompt: "सबसे ज़रूरी क्या?",
            options: ["दाम", "रफ़्तार", "भरोसा"],
          },
        ],
      },
    ],
  },
}

export function landingCopy(lang) {
  return COPY[lang] || COPY.en
}
