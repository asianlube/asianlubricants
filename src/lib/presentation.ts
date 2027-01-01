import { z } from 'zod';
const rows = z.array(z.array(z.string()));
export const presentationSchema = z.object({
 pdf:z.string(), slides:z.array(z.object({page:z.number(),title:z.string(),group:z.string(),text:z.string(),image:z.string()})),
 highlights:z.array(z.object({label:z.string(),value:z.string(),note:z.string(),page:z.number()})),
 sales:z.array(z.object({year:z.string(),value:z.string(),kind:z.string()})), forecastAmounts:z.array(z.object({year:z.string(),amount:z.string()})),
 scorecard:rows,cash:rows,dividendCapacity:rows,peers:rows,dividendHistory:rows,ownership:rows,funds:rows,production:rows,volumes:rows,
 dividends:z.array(z.object({year:z.string(),value:z.string(),title:z.string(),note:z.string()})),
 capital:z.array(z.object({label:z.string(),value:z.string(),amount:z.string()})),market:z.array(z.object({label:z.string(),value:z.string()})),
 cases:z.array(z.object({title:z.string(),value:z.string(),text:z.string(),page:z.number()})),growth:z.array(z.object({title:z.string(),text:z.string(),page:z.number()}))
});
export type Presentation = z.infer<typeof presentationSchema>;
export function slidesFor(presentation:Presentation, groups:string[]) { return presentation.slides.filter(slide=>groups.includes(slide.group)); }
