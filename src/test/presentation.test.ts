import {describe,it,expect} from 'vitest';
import {readFileSync} from 'node:fs';
import {presentationSchema,slidesFor} from '@/lib/presentation';
const sql=readFileSync('.lovable/data/final-presentation-release.sql','utf8');
const payload=presentationSchema.parse(JSON.parse(sql.split('$release$')[1]??'{}'));
describe('Final management-approved presentation',()=>{
 it('includes all 58 slides once',()=>{expect(payload.slides).toHaveLength(58);expect(new Set(payload.slides.map(s=>s.page)).size).toBe(58);});
 it('uses final FY 2082/83 revenue rather than the superseded figure',()=>expect(payload.highlights.find(h=>h.label==='Sales')?.value).toBe('NPR 9.95 Cr'));
 it('labels future revenue as projected',()=>expect(payload.sales.filter(s=>s.year>='2083/84').every(s=>s.kind==='Projected')).toBe(true));
 it('retains proposed and conditional dividend language',()=>{expect(payload.dividends[0]?.title).toContain('proposed');expect(payload.dividends[1]?.note).toContain('Not a guaranteed return');});
 it('keeps Asian private and unlisted in peer comparisons',()=>{expect(payload.peers[0]?.[3]).toBe('Private');expect(payload.peers[1]?.[3]).toBe('Not listed');});
 it('routes product slides to the product group',()=>{expect(slidesFor(payload,['products'])).toHaveLength(11);expect(slidesFor(payload,['products'])[0]?.page).toBe(17);});
});
