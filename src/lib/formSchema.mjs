export function parseRawQuestions(value) {
  if (!value) return []
  if (typeof value === "string") {
    try {
      value = JSON.parse(value)
    } catch {
      return []
    }
  }
  return Array.isArray(value) ? value : []
}

export function splitFormData(rawQuestions) {
  const list = parseRawQuestions(rawQuestions)
  let formDescription = ""
  const questions = []

  for (const item of list) {
    if (item && item.id === "__form_meta__" && item.type === "meta") {
      if (typeof item.description === "string") {
        formDescription = item.description
      }
      continue
    }
    questions.push(item)
  }

  return { formDescription, questions }
}

export function packFormData(questions, formDescription = "") {
  const list = Array.isArray(questions) ? questions : []
  const trimmed = String(formDescription || "").trim()
  if (!trimmed) return list
  return [{ id: "__form_meta__", type: "meta", description: trimmed }, ...list]
}
