// Generate real documents: only the quiz downloads the question bank.
const fs = require("node:fs");
const path = require("node:path");
const {createHash} = require("node:crypto");
const {chapters, lectures} = require("./chapters.js");
const {blocks, themes, chapterCard, esc} = require("./catalog.cjs");
const {addEquationPages,group} = require("./equation-pages.cjs");

const template = fs.readFileSync(path.join(__dirname,"pages.tmpl"),"utf8");
const shell = template.slice(0,template.indexOf('<section id="home">'));
const footer = template.match(/<\/main><footer>.*?<\/footer>/s)[0];
const pages = new Map();
for (const m of template.matchAll(/<section id="([\w-]+)">([\s\S]*?)<\/section>/g)) pages.set(m[1],m[0]);
const names = {home:"index",lesson:"first-lesson",try:"your-turn",recall:"recall",cram:"chapters",tools:"exam-tools",eliminate:"elimination",sheets:"note-sheets",course:"course-map"};
function file(id) {return (names[id] || id.replace(/^ch(\d+)$/,"chapter-$1"))+".html";}
function fill(id,old,value) {pages.set(id,pages.get(id).replace(old,()=>value));}
fill("cram",'<div id="groups"></div>',blocks.map(([id,name,label],i)=>`<a class="row" href="#${id}"><small>${name}</small><strong>${themes[i]}</strong><span>${label} →</span></a>`).join(""));
fill("course",'<tbody id="schedule"></tbody>',"<tbody>"+lectures.map(([date,ss],i)=>`<tr><td>${i+1}</td><td>${date}</td><td>${ss}</td></tr>`).join("")+"</tbody>");
fill("practice","</select>",chapters.map(([n,title])=>`<option value="${n}">Ch. ${n} · ${title}</option>`).join("")+"</select>");
blocks.forEach(([id,name,label,min,max],i)=>{
  pages.set(id,`<section id="${id}"><a class="back" href="#cram">← All chapters</a><p class="tag">${name} · ${label}</p><h2>${themes[i]}</h2><p>Choose a chapter. Read the idea, work through the example, then try a question from memory.</p>${chapters.filter(([n])=>n>=min&&n<=max).map(([n,title,cue])=>`<a class="row" href="#ch${n}"><small>CH ${n}</small><strong>${title}</strong><span>${esc(cue)} →</span></a>`).join("")}</section>`);
});
chapters.forEach(ch=>pages.set("ch"+ch[0],chapterCard(ch).replace("</article>",` <a href="equations-${group(ch[0])}.html#eq${ch[0]}">Chapter ${ch[0]} formula guide</a></article>`)));
for (const [id] of blocks) fill(id,"</h2>",`</h2><p><a href="equations-${id}.html">Open the ${id==="final"?"final":id.toUpperCase()} equation guide →</a></p>`);
fill("sheets","</h2>",'</h2><p><a class="cta" href="crib.html">Open the two-page cumulative crib sheet →</a></p>');
addEquationPages(pages);
const legacy = Object.fromEntries([...pages.keys()].filter(id=>id!=="home").map(id=>[id,file(id)]));
for (const [id,content] of pages) {
  const sheet = ["crib","notebook"].includes(id);
  const tab = id.startsWith("equations")||sheet?"equations":["home","lesson","try","recall"].includes(id)?"home":["tools","sheets","eliminate","course"].includes(id)?"tools":id==="practice"?"practice":"cram";
  let html = shell.replace(/<nav[\s\S]*?<\/nav>/,nav=>nav.replace(`href="#${tab}"`,`aria-current="${tab===id?"page":"location"}" href="#${tab}"`));
  const title = content.match(/<h[12]>(.*?)<\/h[12]>/s)[1].replace(/<br>/g," ").replace(/<[^>]+>/g,"");
  html = html.replace(/<title>.*?<\/title>/,`<title>${title} | PHYS 152</title>`);
  if (sheet) html = html.replace("</head>",'<link rel="stylesheet" href="crib.css"></head>');
  if (id==="notebook") {
    // Inline the small face so direct file:// use does not depend on local font-fetch policy.
    const font = fs.readFileSync(path.join(__dirname,"margin-pencil.ttf")).toString("base64");
    html = html.replace("</head>",`<style>@font-face{font-family:"Margin Pencil";src:url(data:font/ttf;base64,${font}) format("truetype");font-weight:400 740}</style><link rel="stylesheet" href="notebook.css"></head>`);
  }
  html += id==="home"?content:content.replace(/^(<(?:section|article)[^>]+>)([\s\S]*?)<\/h2>([\s\S]*)(<\/(?:section|article)>)$/, '$1<div class="spread-title">$2</h2></div><div class="spread-body">$3</div>$4');
  html = (html+footer).replace(/href="#([\w-]+)"/g,(match,target)=>pages.has(target)?`href="${file(target)}"`:match);
  if (sheet) html = html.replace(/href="(phys152-[\w-]+\.pdf)"/g,(_,name)=>{
    const version = createHash("sha256").update(fs.readFileSync(path.join(__dirname,name))).digest("hex").slice(0,12);
    return `href="${name}?v=${version}"`;
  });
  if(id==="home") html+=`<script>const old=new Map(Object.entries(${JSON.stringify(legacy)}));const destination=old.get(location.hash.slice(1));if(destination)location.replace(destination);</script>`;
  if(id==="practice") html+='<script src="practice.js"></script>';
  if(["practice","try","lesson"].includes(id)) html+='<script src="study.js"></script>';
  fs.writeFileSync(path.join(__dirname,file(id)),html+"\n</body></html>\n");
}
console.log(`Built ${pages.size} standalone pages.`);
