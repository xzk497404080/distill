<script setup>
import {ref,computed,watch} from 'vue'
import {withBase} from 'vitepress'
import {data} from './notes.data.js'
const q=ref(''),hits=ref([]),state=ref(''),filters=ref({category:'',source:'',tags:'',month:''}),featured=ref(false)
const labels={category:'分类',source:'来源',tags:'标签',month:'月份'}
const values=(x,k)=>k==='month'?[x.date.slice(0,7)]:[].concat(x[k]||[])
const choices=k=>[...new Set(data.flatMap(x=>values(x,k)))]
let seq=0
watch(q,async v=>{const id=++seq;hits.value=[];state.value='';if(!v.trim())return;state.value='检索中…';try{const pf=await import(/* @vite-ignore */ withBase('/pagefind/pagefind.js'));const r=await pf.search(v.trim());const urls=await Promise.all(r.results.map(async x=>(await x.data()).url));if(id===seq){hits.value=urls;state.value=''}}catch{if(id===seq)state.value='全文索引未加载，当前仅检索标题和摘要等信息'}})
const notes=computed(()=>data.filter(x=>(!featured.value||x.featured)&&Object.entries(filters.value).every(([k,v])=>!v||values(x,k).includes(v))&&([x.title,x.author,x.summary,x.tags,x.source,x.category].join(' ').toLowerCase().includes(q.value.trim().toLowerCase())||hits.value.some(u=>u.endsWith(x.link)))))
function random(){location.href=withBase(notes.value[Math.floor(Math.random()*notes.value.length)].link)}
</script>
<template><main class="shelf"><small>DISTILL　 /　 PUBLIC NOTEBOOK</small><h1>萃取<span>。</span></h1><p>信息会流走，思考会留下。</p><aside>{{data.length}} 篇笔记　 /　 {{choices('category').length}} 个分类　 /　 约 {{data.reduce((s,x)=>s+x.words,0)}} 字</aside>
<input type="search" aria-label="全文搜索" v-model="q" placeholder="搜索标题、作者、标签或全文…"><div class="tools"><select v-for="(label,k) in labels" :key="k" :aria-label="label" v-model="filters[k]"><option value="">全部{{label}}</option><option v-for="v in choices(k)" :key="v">{{v}}</option></select><button :aria-pressed="featured" @click="featured=!featured">精选</button><button :disabled="!notes.length" @click="random">随机阅读 ↗</button></div>
<p role="status">{{state|| (notes.length?`按收录时间 · ${notes.length} 篇`:'没有匹配的笔记，试试减少筛选条件。')}}</p><a v-for="x in notes" :key="x.link" class="entry" :href="withBase(x.link)"><small>{{x.date}}　 /　 {{x.category}}　 /　 {{x.source}}</small><h2>{{x.title}}</h2><p>{{x.summary}}</p><span v-for="t in x.tags" :key="t">#{{t}}　</span></a></main></template>
