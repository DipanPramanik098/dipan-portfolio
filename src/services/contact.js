export function validateMessage(fields) {
  const errors = {};
  if (!fields.name || fields.name.length > 80) errors.name = "Enter your name (up to 80 characters).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email) || fields.email.length > 254)
    errors.email = "Enter a valid email address.";
  if (!fields.subject || fields.subject.length > 120 || /[\r\n]/.test(fields.subject))
    errors.subject = "Enter a subject (up to 120 characters).";
  if (fields.message.length < 10 || fields.message.length > 1500)
    errors.message = "Use 10 to 1,500 characters for your message.";
  return errors;
}

export function draftUrl(address, fields) {
  const body = [fields.message, "", fields.name, fields.email].join("\r\n");
  return "mailto:" + address + "?subject=" + encodeURIComponent(fields.subject) +
    "&body=" + encodeURIComponent(body);
}

// Accept the public ID or the exact HTTPS endpoint. Never POST to arbitrary hosts.
export function parseFormId(value) {
  const match = /^(?:https:\/\/formspree\.io\/f\/)?([A-Za-z0-9_-]+)\/?$/.exec(value.trim());
  const id = match?.[1] ?? "";
  return /^(abcdefgh|YOUR_FORM_ID|YOUR_FORMSPREE_ID)$/i.test(id) ? "" : id;
}

export async function submitMessage(value, fields) {
  const id = parseFormId(value);
  if (!id) throw new Error("Invalid form ID");
  const body = new FormData();
  for (const [key, field] of Object.entries(fields)) body.append(key, field);

  // Let the browser set the multipart boundary.
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch("https://formspree.io/f/" + id, {
      method: "POST", headers: { Accept: "application/json" }, body,
      signal: controller.signal,
    });
    if (response.status === 429) return "limited";
    const result = await response.json().catch(() => null);
    const rawCode = result?.errors?.[0]?.code ?? result?.error?.code;
    const code = typeof rawCode === "string" && /^[A-Z_]{3,60}$/.test(rawCode) ? rawCode : "";
    if (response.status === 404 || code === "FORM_NOT_FOUND") return "missing";
    if (!response.ok || result?.ok === false || result?.errors?.length || result?.error)
      return "HTTP " + response.status + (code ? " · " + code : "");
    if (result?.ok !== true && response.status !== 204) return "unconfirmed";
    return "accepted";
  } catch {
    return controller.signal.aborted ? "timeout" : "network";
  } finally {
    clearTimeout(timer);
  }
}
