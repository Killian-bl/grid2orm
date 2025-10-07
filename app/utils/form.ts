export function getFormValue(formData: FormData, key: string): string {
  const value = formData.get(key);

  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`Missing or invalid form field: "${key}"`);
  }

  return value;
}
