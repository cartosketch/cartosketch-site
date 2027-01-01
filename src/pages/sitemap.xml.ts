import {catalogue,type Post} from '../lib/articles'
import {escape} from '../lib/markdown'
import {languages,canonical} from '../lib/urls'
import pages from '../data/pages.json'
import {worldStory,worldTrail} from '../lib/world'
import retired from '../data/noindex.json'

export async function GET(){
 const entries:string[]=[]
 function add(path:string,posts?:Map<string,Post>){
   const alternates=[...languages,'x-default'].map(l=>'<xhtml:link rel="alternate" hreflang="'+l+'" href="'+canonical(l==='x-default'?'en':l,path)+'"/>').join('')
   for(const l of languages){
     const data=posts?.get(l)?.data
     // Content revision date, never the build date.
     const revised = !posts && worldStory(l) && (path==='/' || worldTrail(l,path).length)
     const date=data?.updated||data?.date||(revised?'2027-01-01':undefined)
     entries.push('<url><loc>'+canonical(l,path)+'</loc>'+(date?'<lastmod>'+escape(date)+'</lastmod>':'')+alternates+'</url>')
   }
 }
 for(const path of Object.keys(pages)){
    if((retired as string[]).includes(path))continue
    add(path)
 }
 for(const [path,versions] of await catalogue()){
    add(path,versions)
 }
 return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+entries.join('\n')+'\n</urlset>')
}
