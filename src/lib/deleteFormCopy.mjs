export function deleteFormCopy(lang = "en") {
  if (lang === "hi") {
    return {
      deleteAction: "हटाएँ",
      deleteForm: "फ़ॉर्म हटाएँ",
      moreActions: "और विकल्प",
      dialogTitle: "फ़ॉर्म हटाएँ",
      responsesSingular: "1 जवाब भी हट जाएगा।",
      responsesPlural: (count) => `${count} जवाब भी हट जाएँगे।`,
      responsesZero: "इस फ़ॉर्म में अभी कोई जवाब नहीं है।",
      warning: "इसे वापस नहीं लाया जा सकता। शेयर लिंक काम करना बंद कर देगा।",
      downloadCsvFirst: "पहले जवाब (CSV) डाउनलोड करें",
      typePrompt: 'पुष्टि करने के लिए "हटाएँ" लिखें',
      confirmWord: "हटाएँ",
      cancel: "रद्द करें",
      confirmDelete: "फ़ॉर्म हटाएँ",
      deleting: "हट रहा है…",
      deletedNotice: "फ़ॉर्म हटा दिया गया।",
      deleteError: "फ़ॉर्म हटाया नहीं जा सका। कृपया फिर से कोशिश करें।",
    }
  }

  return {
    deleteAction: "Delete",
    deleteForm: "Delete form",
    moreActions: "More actions",
    dialogTitle: "Delete form",
    responsesSingular: "1 response will also be deleted.",
    responsesPlural: (count) => `${count} responses will also be deleted.`,
    responsesZero: "This form has 0 responses.",
    warning: "This cannot be undone. The share link will stop working.",
    downloadCsvFirst: "Download responses (CSV) first",
    typePrompt: 'Type "DELETE" to confirm',
    confirmWord: "DELETE",
    cancel: "Cancel",
    confirmDelete: "Delete form",
    deleting: "Deleting…",
    deletedNotice: "Form deleted",
    deleteError: "Could not delete this form. Please try again.",
  }
}

export function isDeleteConfirmed(input, lang = "en") {
  const { confirmWord } = deleteFormCopy(lang)
  return String(input || "").trim() === confirmWord
}

