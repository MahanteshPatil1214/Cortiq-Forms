export function responsePayload(formId, answers) {
  return { form_id: formId, answers }
}

export function submitReducer(state, event) {
  if (event.type === "start" || event.type === "retry") {
    if (state.status === "submitting" || state.status === "done") return state
    return { status: "submitting", error: "" }
  }

  if (event.type === "success") {
    return { status: "done", error: "" }
  }

  if (event.type === "failure") {
    return { status: "error", error: event.message }
  }

  return state
}
