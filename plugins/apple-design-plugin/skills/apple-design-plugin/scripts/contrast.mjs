const [fg,bg,threshold='4.5']=process.argv.slice(2)
if(![fg,bg].every(c=>/^#?[a-f0-9]{6}$/i.test(c??'')) ||
   !/^\d+(\.\d+)?$/.test(threshold)||Number(threshold)<1||Number(threshold)>21||process.argv.length>5){
  console.error("node scripts/contrast.mjs '#112233' '#FFFFFF' [1~21]");process.exit(2)
}
function luminance(color){
  const [r,g,b]=color.replace('#','').match(/../g).map(hex=>{
    const c=parseInt(hex,16)/255
    return c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4
  })
  return 0.2126*r+0.7152*g+0.0722*b
}
const [low,high]=[fg,bg].map(luminance).sort((a,b)=>a-b)
const ratio=(high+.05)/(low+.05)
const pass=ratio>=Number(threshold)
console.log(ratio.toFixed(3)+':1 · 기준 '+threshold+':1 · '+(pass?'통과':'미달'))
process.exitCode=pass?0:1
