import {createContentLoader} from 'vitepress'
export default createContentLoader('notes/*.md',{includeSrc:true,transform:pages=>pages.map(({url,frontmatter:f,src})=>({...f,link:url,date:String(f.date).slice(0,10),words:src.replace(/\s/g,'').length})).sort((a,b)=>b.date.localeCompare(a.date))})
