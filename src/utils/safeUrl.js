// الروابط تأتي من رد النموذج (نص غير موثوق) — نسمح فقط بـ http/https
// لمنع روابط مثل javascript: أو data: من الوصول إلى href.
export function safeUrl(url) {
  try {
    const u = new URL(url)
    return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : undefined
  } catch {
    return undefined
  }
}
