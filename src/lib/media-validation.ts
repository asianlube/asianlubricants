export function detectMedia(bytes: Uint8Array): string | null {
  if (bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) return 'image/jpeg';
  if ([137,80,78,71,13,10,26,10].every((n,i)=>bytes[i]===n)) return 'image/png';
  const start = new TextDecoder().decode(bytes.slice(0,12));
  if (start.startsWith('RIFF') && start.slice(8)==='WEBP') return 'image/webp';
  if (start.startsWith('%PDF-')) return 'application/pdf';
  return null;
}