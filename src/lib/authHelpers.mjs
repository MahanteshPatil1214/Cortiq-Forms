export function sanitizeNextPath(value, fallback = "/forms") {
  if (typeof value !== "string") return fallback
  const trimmed = value.trim()
  if (!trimmed.startsWith("/")) return fallback
  if (trimmed.startsWith("//") || trimmed.startsWith("/\\")) return fallback
  if (trimmed.includes("://")) return fallback
  return trimmed
}

export function isValidEmail(email) {
  if (typeof email !== "string") return false
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

export function isValidPassword(password) {
  return typeof password === "string" && password.length >= 8
}

export function isProtectedPath(pathname) {
  if (typeof pathname !== "string") return false
  if (pathname === "/create" || pathname.startsWith("/create/")) return true
  if (pathname === "/forms" || pathname.startsWith("/forms/")) return true
  return /^\/f\/[^/]+\/results(\/|$)/.test(pathname)
}

export function friendlyAuthError(error, lang = "en") {
  const hi = lang === "hi"
  const code = String(error?.code || "").toLowerCase()
  const message = String(error?.message || "").toLowerCase()

  if (
    code === "invalid_credentials" ||
    message.includes("invalid login credentials") ||
    message.includes("invalid_credentials")
  ) {
    return hi ? "गलत ईमेल या पासवर्ड।" : "Wrong email or password."
  }

  if (
    code === "user_already_exists" ||
    code === "email_exists" ||
    message.includes("already registered") ||
    message.includes("already exists")
  ) {
    return hi ? "यह ईमेल पहले से पंजीकृत है।" : "This email is already registered."
  }

  if (code === "email_not_confirmed" || message.includes("email not confirmed")) {
    return hi
      ? "कृपया साइन इन करने से पहले अपना ईमेल कन्फर्म करें।"
      : "Please confirm your email before signing in."
  }

  if (code === "weak_password" || message.includes("password should be at least")) {
    return hi
      ? "पासवर्ड कम से कम 8 अक्षरों का होना चाहिए।"
      : "Password must be at least 8 characters."
  }

  if (
    code === "over_email_send_rate_limit" ||
    code === "over_request_rate_limit" ||
    message.includes("rate limit") ||
    message.includes("too many requests")
  ) {
    return hi
      ? "बहुत ज़्यादा प्रयास किए गए। कृपया कुछ देर बाद फिर कोशिश करें।"
      : "Too many attempts. Please wait a moment and try again."
  }

  if (code === "same_password" || message.includes("different from the old password")) {
    return hi
      ? "नया पासवर्ड पुराने पासवर्ड से अलग होना चाहिए।"
      : "New password must be different from your current password."
  }

  if (message.includes("fetch") || message.includes("network")) {
    return hi
      ? "सर्वर से संपर्क नहीं हो सका। कृपया अपना इंटरनेट जांचें।"
      : "Could not reach the server. Please check your connection and try again."
  }

  return hi
    ? "कुछ गड़बड़ हो गई। कृपया फिर से कोशिश करें।"
    : "Something went wrong. Please try again."
}

export function authCopy(lang = "en") {
  if (lang === "hi") {
    return {
      brand: "Cortiq Forms",
      signInTab: "साइन इन",
      createTab: "खाता बनाएँ",
      signInHeading: "अपने खाते में साइन इन करें",
      createHeading: "नया खाता बनाएँ",
      sub: "अपने फ़ॉर्म बनाने, साझा करने और परिणाम देखने के लिए आगे बढ़ें।",
      emailLabel: "ईमेल",
      emailPlaceholder: "you@company.com",
      passwordLabel: "पासवर्ड",
      passwordPlaceholder: "कम से कम 8 अक्षर",
      showPassword: "पासवर्ड दिखाएँ",
      hidePassword: "पासवर्ड छिपाएँ",
      signInButton: "साइन इन करें",
      createButton: "खाता बनाएँ",
      signingIn: "साइन इन हो रहा है…",
      creating: "खाता बन रहा है…",
      invalidEmail: "कृपया सही ईमेल पता दर्ज करें।",
      shortPassword: "पासवर्ड कम से कम 8 अक्षरों का होना चाहिए।",
      confirmEmailNotice: "अपना खाता कन्फर्म करने के लिए अपना ईमेल जांचें।",
      backHome: "होम पर वापस जाएँ",
      signOut: "साइन आउट",
      signInLink: "साइन इन",
    }
  }

  return {
    brand: "Cortiq Forms",
    signInTab: "Sign in",
    createTab: "Create account",
    signInHeading: "Sign in to your account",
    createHeading: "Create your account",
    sub: "Continue to build forms, share links, and view responses.",
    emailLabel: "Email",
    emailPlaceholder: "you@company.com",
    passwordLabel: "Password",
    passwordPlaceholder: "At least 8 characters",
    showPassword: "Show password",
    hidePassword: "Hide password",
    signInButton: "Sign in",
    createButton: "Create account",
    signingIn: "Signing in…",
    creating: "Creating account…",
    invalidEmail: "Please enter a valid email address.",
    shortPassword: "Password must be at least 8 characters.",
    confirmEmailNotice: "Check your email to confirm your account",
    backHome: "Back to home",
    signOut: "Sign out",
    signInLink: "Sign in",
  }
}
