import {readFile, writeFile, mkdir, mkdtemp, rename, rm, readdir} from 'node:fs/promises'
import {join,dirname} from 'node:path'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'
import {setTimeout as delay} from 'node:timers/promises'

const refs = join(dirname(fileURLToPath(import.meta.url)), '../references')
const library = join(refs,'hig')
const base = 'https://developer.apple.com/design/human-interface-guidelines/'
const json = async path => JSON.parse(await readFile(path,'utf8'))
const topics = await json(join(refs,'topics.json'))
if (topics.length < 123 || topics.some(([slug])=>!/^[a-z0-9-]+$/.test(slug)) ||
    new Set(topics.map(([slug])=>slug)).size !== topics.length) throw Error('문서 목록을 확인하세요.')
const digest = data => createHash('sha256').update(data).digest('hex')
const inventory = dir => json(join(dir,'index.json'))
function inspect(slug,category,bytes) {
  const md = new TextDecoder('utf-8',{fatal:true}).decode(bytes)
  const meta = JSON.parse(md.match(/^\s*<!--([\s\S]+?)-->/)?.[1] ?? '{}')
  if (meta.identifier?.toLowerCase() !== '/design/human-interface-guidelines/'+slug ||
      !meta.title || !/^# .+/m.test(md) || !md.includes('Apple Inc.') || bytes.length < 500)
    throw Error('Apple 문서 형식 또는 주소 불일치 '+slug+' '+meta.identifier)
  const changed = md.split(/^## Change log\s*$/m)[1]?.match(/^\|\s*([A-Za-z]+ \d{1,2}, \d{4})\s*\|/m)?.[1]
  return {slug,category,title:meta.title,url:base+slug,changed:changed?new Date(changed+' UTC').toISOString().slice(0,10):null,sha256:digest(bytes)}
}
async function verify(dir, previous=false){
  const {pages,downloaded} = await inventory(dir)
  const expected=previous?pages.map(p=>[p.slug,p.category]):topics
  const names=new Set(['index.json',...expected.map(([slug])=>slug+'.md')])
  const files=await readdir(dir,{withFileTypes:true})
  if (pages.length!==expected.length || names.size!==expected.length+1 ||
      files.length!==names.size || files.some(f=>!f.isFile()||!names.has(f.name)))
    throw Error('원문 폴더의 파일 구성이 예상과 다릅니다. 기존 파일을 확인하세요.')
  for(const [i,[slug,category]] of expected.entries()){
    const info = inspect(slug,category,await readFile(join(dir,slug+'.md')))
    if(JSON.stringify(info)!==JSON.stringify(pages[i])) throw Error('문서 또는 메타데이터 변경 '+slug)
  }
  console.log('원문 '+pages.length+'개 검증 완료 · 수집 '+downloaded)
}
async function download(slug){
  for(let i=0;i<3;i++){
    try{
      const res=await fetch(base+slug+'.md',{signal:AbortSignal.timeout(25000),redirect:'error'})
      if(!res.ok)throw Error(slug+' HTTP '+res.status)
      return Buffer.from(await res.arrayBuffer())
    }catch(e){if(i===2)throw e;await delay(1400*(i+1))}
  }
}
async function refresh(){
  const stage=await mkdtemp(join(refs,'.update-'))
  const tmp=join(stage,'new'), old=join(stage,'previous')
  await mkdir(tmp)
  let usedBackup=false
  try{
    const pages=[], errors=[]
    let next=0
    async function worker(){
      while(next<topics.length){
        const i=next++, [slug,category]=topics[i]
        try{
          const data=await download(slug)
          pages[i]=inspect(slug,category,data)
          await writeFile(join(tmp,slug+'.md'),data)
        }catch(e){errors.push(slug+' '+e.message)}
        await delay(240)
      }
    }
    await Promise.all(Array.from({length:4},worker))
    if(errors.length)throw Error(errors.join('\n'))
    await writeFile(join(tmp,'index.json'),JSON.stringify({downloaded:new Date().toISOString(),pages},null,2)+'\n')
    await verify(tmp)
    const before=await inventory(library).catch(e=>{if(e.code!=='ENOENT')throw e})
    if(before){
      await verify(library,true)
      const changed=pages.filter(p=>!before.pages.some(o=>o.slug===p.slug&&o.sha256===p.sha256))
      console.log('변경된 파일',changed.length,changed.map(p=>p.slug).join(', '))
      await rename(library,old)
      usedBackup=true
    }
    try{await rename(tmp,library)}
    catch(e){if(usedBackup){await rename(old,library);usedBackup=false}throw e}
    usedBackup=false
  }finally{if(!usedBackup)await rm(stage,{recursive:true,force:true})}
}
async function getIndex(){
  const cached=await inventory(library).catch(e=>{if(e.code!=='ENOENT')throw e})
  const index=cached??await json(join(refs,'hig-index.json'))
  const aliases=await json(join(refs,'ko.json'))
  if(index.pages.length!==topics.length || topics.some(([slug,category],i)=>{
    const p=index.pages[i]
    return p.slug!==slug || p.category!==category || p.url!==base+slug ||
      !p.title || !aliases[slug] || !/^[a-f0-9]{64}$/.test(p.sha256)
  }))throw Error('Invalid HIG index or missing keyword mapping')
  return {pages:index.pages,local:Boolean(cached),aliases}
}
const [action,...args]=process.argv.slice(2)
if(action==='refresh')await refresh()
else if(action==='verify'){
  const {local,pages}=await getIndex()
  if(local)await verify(library)
  else console.log('Verified '+pages.length+' index entries and keyword mappings. No local Markdown cache.')
}
else if(action==='search'&&args.length){
  const {pages,local,aliases}=await getIndex()
  const results=[]
  for(const p of pages){
    const md=local?await readFile(join(library,p.slug+'.md'),'utf8'):''
    const lines=md.split('\n')
    const norm=s=>s.toLowerCase().replace(/[\s-]/g,'')
    let score=0,hit=-1
    for(const q of args.join(' ').toLowerCase().split(/\s+/).filter(Boolean)){
      const idx=lines.findIndex(l=>l.toLowerCase().includes(q))
      if(hit===-1&&idx!==-1)hit=idx
      score+=p.slug===q||aliases[p.slug]===q?100:norm(p.title+' '+p.slug+' '+aliases[p.slug]).includes(norm(q))?30:idx>=0?1:0
    }
    if(score)results.push({score,p,hit})
  }
  for(const {p,hit} of results.sort((a,b)=>b.score-a.score).slice(0,10))
    console.log(aliases[p.slug]+' · '+p.title+' · '+(p.changed??'변경일 미표기')+(local?'\nreferences/hig/'+p.slug+'.md'+(hit>=0?':'+(hit+1):''):'')+'\n'+p.url)
  if(!results.length){console.log('검색 결과 없음');process.exitCode=1}
}else{console.error('node scripts/hig.mjs verify | search <한글 주제 또는 영문> | refresh');process.exitCode=2}
