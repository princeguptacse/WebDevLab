// P16: reusable string-manipulation functions

// "  pRiNcE   kUMAR " -> "Prince Kumar"
function formatName(name) {
  return name
    .trim()
    .split(/\s+/)
    .map(word => `${word.charAt(0).toUpperCase()}${word.slice(1).toLowerCase()}`)
    .join(" ");
}

// "My First Web Project!" -> "my-first-web-project"
function createSlug(title) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s-]+/g, "-")
    .replace(/^-|-$/g, "");
}

// Cuts long text and adds "..." (result is never longer than maxLength)
function truncateText(text, maxLength = 30) {
  if (text.length <= maxLength) return text;
  if (maxLength <= 3) return text.slice(0, maxLength);
  return `${text.slice(0, maxLength - 3).trimEnd()}...`;
}

// "student@example.com" -> "s*****t@example.com"
function maskEmail(email) {
  const parts = email.split("@");
  if (parts.length !== 2 || !parts[0] || !parts[1]) return "Invalid email";
  const [user, domain] = parts;
  const masked = user.length <= 2
    ? `${user[0]}*`
    : `${user[0]}${"*".repeat(user.length - 2)}${user.slice(-1)}`;
  return `${masked}@${domain}`;
}

console.log(formatName("  pRiNcE   kUMAR "));
console.log(createSlug("My First Web Project!"));
console.log(truncateText("JavaScript string methods are very useful in web development", 30));
console.log(maskEmail("student@example.com"));
console.log(maskEmail("ab@example.com"));
console.log(maskEmail("wrong-email"));
