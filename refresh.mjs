import { writeFile } from 'node:fs/promises'
const theme = {
  "name": "Pixel Studio",
  "file": "studio",
  "bg": "#17152f",
  "panel": "#282048",
  "line": "#4f406e",
  "a": "#86f9cb",
  "b": "#ffbf7e",
  "c": "#fb82a3",
  "fg": "#fff3d6",
  "sub": "#d4c7f3",
  "dim": "#413567",
  "tag": "WORK LOG",
  "kind": "pixel",
  "tag1": "QUEST 01",
  "tag2": "QUEST 02"
}

function renderActivity(t,days,compact=false) {
 const {fg,a,b,c,panel,sub,dim,line,kind}=t
 const pixel=kind==='pixel',neon=kind==='neon',city=kind==='city',lab=kind==='lab'
 const round=pixel?0:18
 const mono="Consolas,'Liberation Mono','Courier New',monospace"
 const face=pixel?mono:"Arial,Helvetica,sans-serif"
 const label=(x,y,size,txt,color=fg,weight=400,font=face,spacing=0)=>`<text x="${x}" y="${y}" font-size="${size}" font-family="${font}" fill="${color}" font-weight="${weight}" letter-spacing="${spacing}">${txt}</text>`
 const sum=days.reduce((n,d)=>n+d.contributionCount,0), n=days.filter(d=>d.contributionCount>0).length
 const dt=(d)=>new Date(d.date+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'})
 const dates=dt(days[0])+' – '+dt(days.at(-1))+' '+days.at(-1).date.slice(0,4)
 const left=32
 const legend=`${sum} contribution${sum===1?'':'s'}  ·  ${n} active day${n===1?'':'s'}`
 const top=Math.max(...days.map(d=>d.contributionCount),2)
 const icons=`<g transform="translate(32 23) scale(.74)" fill="${a}">
 <path d="M12 0h36v24H36v12H24V24H12ZM0 24h12v12h12v12H12v12H0ZM48 24h12v36H48V48H36V36h12Z"/></g>`
 const head=icons+label(94,56,33,'@Dreizzzyyy',fg,700,mono,-1)+`<text x="926" y="54" fill="${a}" text-anchor="end" font-family="${mono}" font-size="22" font-weight="bold">Python · SQL · pandas · SQLite · pytest</text>`
 const intro=label(32,109,pixel?26:30,lab?'I test my pipelines and the reports they produce.':city?'I build data pipelines and check AI reports.':neon?'I follow the data from raw receipts to AI reports.':'I clean messy data and test AI reports.',fg,pixel?700:600,face,pixel?-.6:-.45)
 let row=''
 if(neon)row=`<path d="M31 221H924" stroke="${dim}" stroke-width="7"/><path d="M31 221H924" opacity=".68" stroke="${b}" stroke-dasharray="35 858" stroke-linecap="round" stroke-width="5" class="run"/>`
 days.forEach(({date,contributionCount:q},i)=>{
   const x=32+i*32+13,y=225,color=q?(q===top?b:a):dim
   const h=q?Math.max(12,Math.round(30*q/top)):4
   row+=`<g transform="translate(${x} ${y})"><title>${date} · ${q}</title>`
   if(q) row+=`<g class="pulse" style="animation-delay:-${i%6*.47}s">`
   if(neon){
     row+=q?`<circle cy="-4" r="${q===top?13:9}" fill="${panel}" stroke="${color}" stroke-width="4"/><circle cy="-4" r="4" fill="${color}"/>`:`<circle cy="-4" r="6" fill="${panel}" stroke="#6661a6" stroke-width="3"/>`
   }else if(city){
     row+=`<path fill="${color}" opacity=".56" d="M-14 0 0 7V11L-14 4Z"/><path fill="${color}" opacity=".36" d="M14 0 0 7V11L14 4Z"/><path fill="${color}" d="M-14 0 0-7 14 0 0 7Z"/>`
     if(q)row+=`<path fill="${color}" d="M-11-2 0 4V${4-h}L-11 ${-2-h}Z"/><path fill="${color}" opacity=".6" d="M11-2 0 4V${4-h}L11 ${-2-h}Z"/><path fill="${fg}" d="M-11 ${-2-h} 0 ${-8-h} 11 ${-2-h} 0 ${4-h}Z"/>`
   }else if(pixel){
      row+=`<path fill="${color}" d="M-13 6v-26h26V6Z"/>`
      if(q)row+=`<path d="M-9-12h5v5h-5zm13 0h5v5H4zM-4-4h8v3h-8z" fill="${panel}"/>`
   }else row+=`<rect x="-12" y="${6-h}" rx="2" width="24" height="${h}" fill="${color}"/>`
   row+=(q?'</g>':'')+'</g>'
 })
 if(compact){
   const margins=[
     icons,
     label(94,57,33,'@Dreizzzyyy',fg,700,mono,-1),
     label(24,111,26,'Data pipelines and AI evaluation',fg,700,face,-.65),
     label(24,151,21,'Python · SQL · pandas · SQLite · pytest',a,600,mono,-.55),
     '<path d="M24 177H496" stroke="'+line+'" stroke-width="2"/>',
     label(24,218,24,legend,fg,600,face,-.3),
     '<g transform="translate(8 110) scale(.526 .7)">'+row+'</g>',
     label(24,310,21,dates,sub,400,mono)
   ]
   return `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="336" viewBox="0 0 520 336" role="img" aria-labelledby="stats-name">
<title id="stats-name">Dreizzzyyy · ${dates} · ${legend}</title>
<style>@media(prefers-reduced-motion:no-preference){.pulse{animation:shine 3s ease-in-out infinite}.run{animation:shuttle 7s linear infinite}}@keyframes shine{0%,100%{opacity:1}50%{opacity:.73}}@keyframes shuttle{to{stroke-dashoffset:-893}}</style>
<rect x="1" y="1" width="518" height="334" rx="${round}" fill="${panel}" stroke="${line}" stroke-width="2"/>
${margins.join('\n')}
</svg>\n`
 }
 return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="262" viewBox="0 0 960 262" role="img" aria-labelledby="days">
<title id="days">Dreizzzyyy · ${dates} · ${legend}</title>
<style>@media(prefers-reduced-motion:no-preference){.pulse{animation:shine 3s ease-in-out infinite}.run{animation:shuttle 7s linear infinite}}@keyframes shine{0%,100%{opacity:1}50%{opacity:.73}}@keyframes shuttle{to{stroke-dashoffset:-893}}</style>
<rect x="1" y="1" width="958" height="260" rx="${round}" fill="${panel}" stroke="${line}" stroke-width="2"/>
${head}
${intro}
<path d="M32 135H928" stroke="${line}" stroke-width="2"/>
${label(32,174,22,dates,sub,500,mono)}
<text x="928" y="174" fill="${neon?b:a}" font-family="${mono}" font-weight="bold" text-anchor="end" font-size="23">${legend}</text>
${row}
</svg>\n`
}

async function readDays() {
 if(process.argv.includes('--preview')){
   // Verified on the public profile on 15 December 2026. One row for each calendar day.
   const observed={'2026-11-25':1,'2026-11-27':2,'2026-12-14':1,'2026-12-15':2}
   return Array.from({length:28},(_,i)=>{
     const date=new Date(Date.UTC(2026,10,18+i)).toISOString().slice(0,10)
     return { date,contributionCount:observed[date]??0 }
   })
 }
 if (!process.env.GITHUB_TOKEN) throw new Error('Set GITHUB_TOKEN in GitHub Actions, or use --preview for the original preview.')
 const query=`query Portfolio { user(login:"Dreizzzyyy") {
     contributionsCollection { contributionCalendar { weeks { contributionDays { date contributionCount } } } }
 } }`
 const response=await fetch('https://api.github.com/graphql',{
   method:'POST',
   headers:{Authorization:`Bearer ${process.env.GITHUB_TOKEN}`,'Content-Type':'application/json'},
   body:JSON.stringify({query}),signal:AbortSignal.timeout(30000)
 })
 if(!response.ok) throw new Error('GitHub HTTP '+response.status)
 const result=await response.json()
 if(result.errors) throw new Error('GitHub could not return the contribution calendar.')
 return result.data.user.contributionsCollection.contributionCalendar.weeks.flatMap(w=>w.contributionDays).slice(-28)
}

async function main() {
 const days=await readDays()
 if(days.length!==28 || days.some(({date,contributionCount:q},i)=>!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isSafeInteger(q)||q<0||
     !Number.isFinite(Date.parse(date))||(i && Date.parse(date)-Date.parse(days[i-1].date)!==86400000))) {
   throw new Error('Invalid calendar. Keeping the last good rendering.')
 }
 for(const compact of [false,true]){
   const file=compact?'compact-activity.svg':'activity.svg'
   const graphic=renderActivity(theme,days,compact)
   const still=graphic.replace(/<style>[\s\S]*?<\/style>/g,'')
   await writeFile(new URL('./art/'+file,import.meta.url),graphic)
   await writeFile(new URL('./art/still-'+file,import.meta.url),still)
 }
}

await main()
