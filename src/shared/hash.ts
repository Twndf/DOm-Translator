export async function hashText(value: string): Promise<string> {
  const data = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', data);

  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

export async function createCacheKey(
  originalText: string,
  targetLanguage: string,
): Promise<string> {
  return hashText(`${originalText.trim()}:${targetLanguage}`);
}
