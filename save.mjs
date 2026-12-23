import fs from 'node:fs'
import path from 'node:path'
import {execFileSync as run} from 'node:child_process'
import matter from 'gray-matter'
import assert from 'node:assert/strict'
const git=(...args)=>run('git',args,{encoding:'utf8'}).trim()
const file=process.argv[2],name=path.basename(file),dir='docs/notes/',dest=dir+name
assert(/^[a-z0-9][a-z0-9-]*\.md$/.test(name),'使用英文短名.md')
const text=fs.readFileSync(file,'utf8')
assert(/^---\r?\n/.test(text)&&!/<\/?[a-zA-Z]|\{\{|javascript:|file:\/\/|\/Users\//i.test(text),'仅接受公开纯 Markdown')
const {data:f,content}=matter(text)
for(const k of ['title','date','source','summary','category'])assert(typeof f[k]==='string'&&f[k].trim(),k)
assert(content.trim()&&Array.isArray(f.tags)&&f.tags.every(x=>typeof x==='string')&&/^\d{4}-\d\d-\d\d$/.test(f.date))
if(f.url)assert(/^https?:\/\//.test(f.url)&&!new URL(f.url).username)
assert.equal(git('remote','get-url','origin'),'https://github.com/xzk497404080/distill.git')
assert.equal(git('branch','--show-current'),'main');assert(!git('status','--porcelain'),'工作区有未提交内容')
git('fetch','origin','main');git('merge','--ff-only','origin/main');assert.equal(git('rev-parse','HEAD'),git('rev-parse','origin/main'))
assert.equal(fs.existsSync(dest),process.argv[3]==='--update','文件已存在或更新目标不存在')
for(const n of fs.readdirSync(dir).filter(x=>x!==name&&x.endsWith('.md'))){const a=matter.read(dir+n);assert(a.data.title!==f.title&&(!f.url||f.url!==a.data.url)&&a.content.trim()!==content.trim(),'重复收录：'+n)}
fs.writeFileSync(dest,text);run('npm',['run','build'],{stdio:'inherit'});git('add','--',dest);git('commit','-m','notes: '+name,'--',dest);git('push','origin','HEAD:main');console.log(git('rev-parse','--short','HEAD'),'https://xzk497404080.github.io/distill/notes/'+name.replace(/md$/,'html'))
