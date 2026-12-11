// Every form on the site posts a hidden "company" field that real visitors
// never see or fill. A filled value means a bot blindly filling every field.
export function isHoneypotFilled(value) {
  return typeof value === "string" && value.trim().length > 0;
}
