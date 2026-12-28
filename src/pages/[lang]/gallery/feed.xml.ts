import {feed} from "../../../lib/feeds"
import {languages, type Language} from "../../../lib/urls"

export const getStaticPaths=()=>languages.filter(lang=>lang!=="en").map(lang=>({params:{lang},props:{lang}}))
export const GET=({props}:{props:{lang:Language}})=>feed("gallery",props.lang)
