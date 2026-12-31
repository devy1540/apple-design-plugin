import {readFile,writeFile} from 'node:fs/promises'
const root=new URL('../',import.meta.url)
const path='plugins/apple-design-plugin/skills/apple-design-plugin/'
const read=file=>readFile(new URL(file,root),'utf8')
const local=process.argv.includes('--local')
const {pages,downloaded}=JSON.parse(await read(path+(local?'references/hig/index.json':'references/hig-index.json')))
const aliases=JSON.parse(await read(path+'references/ko.json'))
const groups={'Getting started':'시작하기',Foundations:'기초',Patterns:'패턴',Components:'컴포넌트',Inputs:'입력',Technologies:'기술'}
const data=pages.map(p=>{
  if(!aliases[p.slug])throw Error(p.slug)
  return [p.title,aliases[p.slug],groups[p.category.split(' › ')[0]]??p.category,p.changed,p.slug]
})
const readCSS=await read(path+"assets/apple-design-plugin.css")
const template=await read('tools/catalog.template')
const out=template.replace('LOCAL_CACHE',String(local)).replace('/*TOKENS*/',()=>readCSS).replace('/*DATA*/',()=>JSON.stringify(data).replaceAll('<','\\u003c')).replace('SNAPSHOT',downloaded.slice(0,10)).replaceAll('SKILL_PATH/',path)
await writeFile(new URL(local?'index.local.html':'index.html',root),out)
