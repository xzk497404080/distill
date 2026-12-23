import Default from 'vitepress/theme'
import {h} from 'vue'
import {useData,withBase} from 'vitepress'
import {data} from './notes.data.js'
import './style.css'
export default {...Default,Layout(){const {frontmatter:f,page}=useData();const n=f.value;return h(Default.Layout,null,{'doc-before':()=>h('header',[h('small',`${n.category}  /  ${n.date}  ·  ${n.source} ${n.author||''}`),h('h1',n.title),n.url?h('a',{href:n.url,target:'_blank',rel:'noopener noreferrer'},'查看原始来源 ↗'):null,h('p',n.summary)]),'doc-after':()=>h('footer',[h('a',{href:withBase('/')},'← 返回书架'),...data.filter(x=>!x.link.endsWith('/'+page.value.relativePath.replace(/\.md$/,'.html'))&&x.tags.some(t=>n.tags?.includes(t))).slice(0,3).map(x=>h('p',[h('a',{href:withBase(x.link)},`延伸阅读 · ${x.title}`)]))])})}}
