import { describe,it,expect } from 'vitest';
import { detectMedia } from '@/lib/media-validation';
describe('Upload signatures',()=>{
 it('rejects executable markup masquerading as an image',()=>expect(detectMedia(new TextEncoder().encode('<svg onload="alert(1)">'))).toBe(null));
 it('recognises PDF files for private document storage',()=>expect(detectMedia(new TextEncoder().encode('%PDF-1.7\n'))).toBe('application/pdf'));
 it('recognises a PNG signature',()=>expect(detectMedia(new Uint8Array([137,80,78,71,13,10,26,10]))).toBe('image/png'));
});