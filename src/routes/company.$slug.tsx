import { createFileRoute, notFound, Link } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { websiteQuery } from '@/lib/catalog';
import { pageMeta } from '@/lib/metadata';
import { PageHero } from '@/components/site/PageHero';
import { Button } from '@/components/ui/button';
export const Route=createFileRoute('/company/$slug')({loader:async({context,params})=>{const pages=await context.queryClient.ensureQueryData(websiteQuery());const page=pages.find(p=>p.slug===params.slug&&p.page_type==='page');if(!page)throw notFound();return page;},head:({loaderData})=>pageMeta(loaderData?.title??'Company information',loaderData?.meta_description??'Company information from Asian Lubricants Company.'),component:CompanyPage});
function CompanyPage(){const {slug}=Route.useParams();const {data}=useSuspenseQuery(websiteQuery());const page=data.find(p=>p.slug===slug);if(!page)return null;return <><PageHero eyebrow="Company information" title={page.title} {...(page.hero_image_url?{image:page.hero_image_url}:{})}/><section className="mx-auto max-w-4xl px-6 py-16"><div className="whitespace-pre-line text-lg leading-8 text-muted-foreground">{page.body}</div><Button asChild className="mt-8"><Link to="/contact">Contact our team</Link></Button></section></>}