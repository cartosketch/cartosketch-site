import template from '../data/llms.txt?raw'
import {english} from '../lib/feeds'
import {origin} from '../lib/urls'

const retired=['cartosketch-vs-mapsmith','cartosketch-vs-worldpainter','cartosketch-vs-buildtheearth','create-with-ai-chat','choose-the-right-area-for-your-minecraft-world','minecraft-world-java-vs-bedrock','turn-any-location-into-a-minecraft-world']
export async function GET(){
 let text=template
 for(const [name,group] of Object.entries({Blog:'blog','Style guides':'gallery',Guides:'guides'})){
    const lines=(await english(group)).filter(({path})=>!retired.includes(path.split('/')[2])).map(({path,post})=>' - ['.trimStart()+post.data.title+']('+origin+path+'): '+post.data.description.trim().replace(/\s+/g,' '))
    text=text.replace('{{'+name+'}}',()=>lines.join('\n'))
 }
 return new Response(text)
}
