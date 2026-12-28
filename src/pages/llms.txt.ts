import template from '../data/llms.txt?raw'
import {feedPosts} from '../lib/feeds'
import {origin} from '../lib/urls'

export async function GET(){
 let text=template
 for(const [name,group] of Object.entries({Blog:'blog','Style guides':'gallery',Guides:'guides'})){
    const lines=(await feedPosts(group,'en')).map(({path,post})=>' - ['.trimStart()+post.data.title+']('+origin+path+'): '+post.data.description.trim().replace(/\s+/g,' '))
    text=text.replace('{{'+name+'}}',()=>lines.join('\n'))
 }
 return new Response(text)
}
