import {catalogue,type Post} from '../lib/articles'
import {escape} from '../lib/markdown'
import {languages,canonical} from '../lib/urls'
import pages from '../data/pages.json'
import retired from '../data/noindex.json'

export async function GET(){
 const entries:string[]=[]
 function add(path:string,translated:string[],posts?:Map<string,Post>){
   const alternates=translated.length?[...translated,'x-default'].map(l=>'<xhtml:link rel="alternate" hreflang="'+l+'" href="'+canonical(l==='x-default'?'en':l,path)+'"/>').join(''):''
   for(const l of translated.length?translated:['en']){
     const data=posts?.get(l)?.data
     const date=data?.updated||data?.date
     entries.push('<url><loc>'+canonical(l,path)+'</loc>'+(date?'<lastmod>'+escape(date)+'</lastmod>':'')+alternates+'</url>')
   }
 }
 for(const path of Object.keys(pages)){
    if((retired as string[]).includes(path))continue
    const localized=['/','/real-world-minecraft-generator','/pricing','/about','/gallery','/use-cases','/blog','/guides'].includes(path)||path.startsWith('/use-cases/')
    add(path,localized?languages:[])
 }
 for(const [path,versions] of await catalogue()){
    if(/^\/guides\/.*minecraft/.test(path))continue
    add(path,languages.filter(l=>versions.has(l)),versions)
 }
 return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+entries.join('\n')+'\n</urlset>')
}
