const TOOLS=[
{slug:'image-compressor',icon:'🖼️',name:'Image Compressor',desc:'Compress JPG, PNG and WebP images up to 90% smaller — right in your browser, no upload.',tag:'Most popular'},
{slug:'pdf-merge',icon:'📄',name:'PDF Merge',desc:'Combine multiple PDF files into one document in seconds. Files never leave your device.',tag:'Free'},
{slug:'qr-generator',icon:'🔳',name:'QR Code Generator',desc:'Create QR codes for links, Wi-Fi, WhatsApp and text. Download as a crisp PNG.',tag:'Free'},
{slug:'password-generator',icon:'🔐',name:'Password Generator',desc:'Generate strong, random passwords with symbols, numbers and custom length.',tag:'Secure'},
{slug:'word-counter',icon:'✍️',name:'Word Counter',desc:'Count words, characters, sentences and reading time instantly as you type.',tag:'Free'},
{slug:'json-formatter',icon:'🧩',name:'JSON Formatter',desc:'Format, validate and minify JSON with clear error messages.',tag:'Developer'},
{slug:'color-palette',icon:'🎨',name:'Color Palette Generator',desc:'Generate beautiful color palettes and copy HEX codes with one click.',tag:'Design'},
{slug:'unit-converter',icon:'📏',name:'Unit Converter',desc:'Convert length, weight, temperature, data and speed instantly.',tag:'Free'},
{slug:'invoice-generator',icon:'🧾',name:'Invoice Generator',desc:'Create a professional invoice and print or save it as PDF. No sign-up.',tag:'Business'},
{slug:'background-remover',icon:'✂️',name:'Background Remover',desc:'Remove solid backgrounds from product photos and logos, free in your browser.',tag:'New'}];
const $=s=>document.querySelector(s), el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
function download(url,name){const a=el('a');a.href=url;a.download=name;a.click()}
function copyText(t,btn){navigator.clipboard.writeText(t).then(()=>{if(btn){const o=btn.textContent;btn.textContent='Copied ✓';setTimeout(()=>btn.textContent=o,1500)}})}

function renderHome(){
  const grid=$('#grid');
  const draw=q=>{grid.innerHTML='';TOOLS.filter(t=>(t.name+t.desc).toLowerCase().includes(q)).forEach(t=>{
    const a=el('a','card',`<div class="icon">${t.icon}</div><h3>${t.name}</h3><p>${t.desc}</p><span class="tag">${t.tag}</span>`);
    a.href='tools/'+t.slug+'/';grid.appendChild(a);});
    if(!grid.children.length)grid.innerHTML='<p style="color:var(--mut)">No tool found. Try another search.</p>';};
  draw('');$('#search').addEventListener('input',e=>draw(e.target.value.toLowerCase().trim()));
}

const IMPL={
'image-compressor'(p){
  p.innerHTML=`<div class="drop" id="drop">📁 Drop your image here or click to choose<br><small>JPG · PNG · WebP — processed locally, never uploaded</small></div>
  <input type="file" id="file" accept="image/*" hidden>
  <div class="row"><div><label>Quality: <span id="qv">70</span>%</label><input type="range" id="q" min="10" max="100" value="70" style="width:100%"></div>
  <div><label>Max width (px, 0 = original)</label><input type="number" id="w" value="0"></div>
  <div><label>Format</label><select id="fmt"><option value="image/jpeg">JPG</option><option value="image/webp">WebP</option><option value="image/png">PNG</option></select></div></div>
  <div class="out" id="out"></div>`;
  let img=new Image(),orig=0,name='image';
  const run=()=>{if(!img.src)return;const maxW=+$('#w').value||img.width;const sc=Math.min(1,maxW/img.width);
    const c=el('canvas');c.width=Math.round(img.width*sc);c.height=Math.round(img.height*sc);
    c.getContext('2d').drawImage(img,0,0,c.width,c.height);
    c.toBlob(b=>{const url=URL.createObjectURL(b);const ext=$('#fmt').value.split('/')[1];
      $('#out').innerHTML=`<b>Original:</b> ${(orig/1024).toFixed(0)} KB &nbsp;→&nbsp; <b>Compressed:</b> ${(b.size/1024).toFixed(0)} KB &nbsp; <b style="color:#7ee7ff">(${Math.max(0,100-b.size/orig*100).toFixed(0)}% smaller)</b><br><br><button class="btn" id="dl">⬇ Download compressed image</button><br><img class="preview" src="${url}">`;
      $('#dl').onclick=()=>download(url,name+'-compressed.'+ext);},$('#fmt').value,+$('#q').value/100);};
  const load=f=>{if(!f)return;orig=f.size;name=f.name.replace(/\.[^.]+$/,'');img.onload=run;img.src=URL.createObjectURL(f);};
  $('#drop').onclick=()=>$('#file').click();$('#file').onchange=e=>load(e.target.files[0]);
  $('#drop').ondragover=e=>e.preventDefault();$('#drop').ondrop=e=>{e.preventDefault();load(e.dataTransfer.files[0]);};
  ['q','w','fmt'].forEach(id=>$('#'+id).oninput=()=>{$('#qv').textContent=$('#q').value;run();});
},
'pdf-merge'(p){
  p.innerHTML=`<div class="drop" id="drop">📄 Drop PDF files here or click to choose<br><small>Select 2 or more PDFs — merged locally, never uploaded</small></div>
  <input type="file" id="file" accept="application/pdf" multiple hidden><div class="out" id="out"></div>
  <br><button class="btn" id="go" disabled style="opacity:.5">Merge PDFs</button>`;
  let files=[];
  const show=()=>{$('#out').innerHTML=files.length?files.map((f,i)=>`${i+1}. ${f.name} <small>(${(f.size/1024).toFixed(0)} KB)</small>`).join('<br>'):'';
    $('#go').disabled=files.length<2;$('#go').style.opacity=files.length<2?.5:1;};
  const add=fs=>{files=[...files,...fs].filter(f=>f.type==='application/pdf');show();};
  $('#drop').onclick=()=>$('#file').click();$('#file').onchange=e=>add([...e.target.files]);
  $('#drop').ondragover=e=>e.preventDefault();$('#drop').ondrop=e=>{e.preventDefault();add([...e.dataTransfer.files]);};
  $('#go').onclick=async()=>{$('#go').textContent='Merging…';
    try{const {PDFDocument}=window.PDFLib;const out=await PDFDocument.create();
      for(const f of files){const src=await PDFDocument.load(await f.arrayBuffer());
        (await out.copyPages(src,src.getPageIndices())).forEach(pg=>out.addPage(pg));}
      const bytes=await out.save();const url=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
      $('#out').innerHTML+=`<br><br><b style="color:#7ee7ff">✓ Done — ${out.getPageCount()} pages merged.</b><br><br><button class="btn" id="dl">⬇ Download merged PDF</button>`;
      $('#dl').onclick=()=>download(url,'merged.pdf');
    }catch(e){$('#out').innerHTML+='<br><b style="color:#ff7b7b">Could not merge — one file may be password-protected.</b>';}
    $('#go').textContent='Merge PDFs';};
},
'qr-generator'(p){
  p.innerHTML=`<label>Text or link</label><input type="text" id="txt" placeholder="https://your-website.com" value="https://">
  <div class="row"><div><label>Size</label><select id="size"><option>256</option><option selected>512</option><option>1024</option></select></div>
  <div><label>Color</label><input type="color" id="col" value="#111111" style="width:100%;height:48px;background:#0b0b20;border:1px solid #ffffff22;border-radius:12px"></div></div>
  <br><button class="btn" id="go">Generate QR Code</button> <button class="btn ghost" id="dl">⬇ Download PNG</button>
  <div class="out" id="out" style="text-align:center"></div>`;
  const gen=()=>{const t=$('#txt').value.trim();if(!t)return;$('#out').innerHTML='';
    new QRCode($('#out'),{text:t,width:+$('#size').value,height:+$('#size').value,colorDark:$('#col').value,colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.M});
    setTimeout(()=>{const img=$('#out img');if(img)img.style.maxWidth='100%';},50);};
  $('#go').onclick=gen;$('#txt').oninput=gen;
  $('#dl').onclick=()=>{const c=$('#out canvas');if(c)download(c.toDataURL('image/png'),'qr-code.png');};
  gen();
},
'password-generator'(p){
  p.innerHTML=`<div class="row"><div><label>Length: <span id="lv">16</span></label><input type="range" id="len" min="6" max="64" value="16" style="width:100%"></div></div>
  <div class="checks"><label><input type="checkbox" id="up" checked> Uppercase A-Z</label><label><input type="checkbox" id="low" checked> Lowercase a-z</label>
  <label><input type="checkbox" id="num" checked> Numbers 0-9</label><label><input type="checkbox" id="sym" checked> Symbols !@#$</label></div>
  <br><button class="btn" id="go">🔄 Generate Password</button> <button class="btn ghost" id="cp">Copy</button>
  <div class="out big" id="out" style="font-family:monospace"></div><div class="out" id="strength"></div>`;
  const gen=()=>{let pool='';if($('#up').checked)pool+='ABCDEFGHJKLMNPQRSTUVWXYZ';if($('#low').checked)pool+='abcdefghijkmnpqrstuvwxyz';
    if($('#num').checked)pool+='23456789';if($('#sym').checked)pool+='!@#$%^&*()-_=+[]{}<>?';
    if(!pool)pool='abcdefghijkmnpqrstuvwxyz';const n=+$('#len').value;$('#lv').textContent=n;
    const arr=new Uint32Array(n);crypto.getRandomValues(arr);
    const pw=[...arr].map(x=>pool[x%pool.length]).join('');$('#out').textContent=pw;
    const bits=Math.round(n*Math.log2(pool.length));
    $('#strength').innerHTML=`Strength: <b style="color:${bits>80?'#5dffa0':bits>55?'#ffd75d':'#ff7b7b'}">${bits>80?'Very strong':bits>55?'Strong':'Weak'}</b> · ~${bits} bits of entropy · generated locally, never sent anywhere.`;};
  $('#go').onclick=gen;['len','up','low','num','sym'].forEach(id=>$('#'+id).oninput=gen);
  $('#cp').onclick=e=>copyText($('#out').textContent,e.target);gen();
},
'word-counter'(p){
  p.innerHTML=`<label>Your text</label><textarea id="txt" placeholder="Type or paste your text here…"></textarea><div class="out" id="out"></div>`;
  const run=()=>{const t=$('#txt').value;const words=(t.match(/\S+/g)||[]).length;
    const sents=(t.match(/[.!?]+(\s|$)/g)||[]).length;const paras=t.split(/\n\s*\n/).filter(x=>x.trim()).length;
    $('#out').innerHTML=`<div class="row" style="text-align:center">
    ${[['Words',words],['Characters',t.length],['No spaces',t.replace(/\s/g,'').length],['Sentences',sents],['Paragraphs',paras],['Reading time',words?Math.max(1,Math.round(words/200))+' min':'0']].map(([k,v])=>`<div><div class="big">${v}</div><small style="color:var(--mut)">${k}</small></div>`).join('')}</div>`;};
  $('#txt').oninput=run;run();
},
'json-formatter'(p){
  p.innerHTML=`<label>JSON input</label><textarea id="txt" placeholder='{"name":"ToolForge","free":true}' style="font-family:monospace"></textarea>
  <br><button class="btn" id="fmt">Format</button> <button class="btn ghost" id="min">Minify</button> <button class="btn ghost" id="cp">Copy result</button>
  <div class="out" id="out" style="font-family:monospace;white-space:pre-wrap"></div>`;
  const parse=()=>JSON.parse($('#txt').value);
  $('#fmt').onclick=()=>{try{$('#out').textContent=JSON.stringify(parse(),null,2);$('#out').style.color='#b8ffc9';}
    catch(e){$('#out').textContent='❌ Invalid JSON: '+e.message;$('#out').style.color='#ff9b9b';}};
  $('#min').onclick=()=>{try{$('#out').textContent=JSON.stringify(parse());$('#out').style.color='#b8ffc9';}
    catch(e){$('#out').textContent='❌ Invalid JSON: '+e.message;$('#out').style.color='#ff9b9b';}};
  $('#cp').onclick=e=>copyText($('#out').textContent,e.target);
},
'color-palette'(p){
  p.innerHTML=`<button class="btn" id="go">🎨 Generate Palette</button> <span style="color:var(--mut);font-size:14px">Click any color to copy its HEX code</span><div class="swatches" id="sw"></div>`;
  const hsl=(h,s,l)=>`hsl(${h},${s}%,${l}%)`;
  const toHex=(h,s,l)=>{s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l);
    const f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));
    return '#'+[f(0),f(8),f(4)].map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('').toUpperCase();};
  const gen=()=>{const base=Math.floor(Math.random()*360);const mode=Math.random();
    const cols=[0,1,2,3,4].map(i=>{const h=mode<.5?(base+i*36)%360:(base+[0,30,150,180,210][i])%360;
      const s=55+Math.floor(Math.random()*35),l=38+i*9;return{css:hsl(h,s,l),hex:toHex(h,s,l),dark:l<62};});
    $('#sw').innerHTML=cols.map(c=>`<div class="sw" data-hex="${c.hex}" style="background:${c.css};color:${c.dark?'#fff':'#111'}">${c.hex}</div>`).join('');
    document.querySelectorAll('.sw').forEach(s=>s.onclick=()=>{copyText(s.dataset.hex);s.textContent='Copied ✓';setTimeout(()=>s.textContent=s.dataset.hex,1200);});};
  $('#go').onclick=gen;gen();
},
'unit-converter'(p){
  const U={Length:{m:1,km:1000,cm:.01,mm:.001,mile:1609.34,yard:.9144,foot:.3048,inch:.0254},
    Weight:{kg:1,g:.001,mg:1e-6,tonne:1000,lb:.453592,ounce:.0283495},
    Data:{byte:1,KB:1024,MB:1048576,GB:1073741824,TB:1099511627776},
    Speed:{'km/h':1,'m/s':3.6,mph:1.60934,knot:1.852}};
  p.innerHTML=`<div class="row"><div><label>Category</label><select id="cat">${[...Object.keys(U),'Temperature'].map(c=>`<option>${c}</option>`).join('')}</select></div>
  <div><label>Value</label><input type="number" id="val" value="1"></div>
  <div><label>From</label><select id="from"></select></div><div><label>To</label><select id="to"></select></div></div>
  <div class="out big" id="out"></div>`;
  const fill=()=>{const c=$('#cat').value;const units=c==='Temperature'?['°C','°F','K']:Object.keys(U[c]);
    $('#from').innerHTML=units.map(u=>`<option>${u}</option>`).join('');
    $('#to').innerHTML=units.map((u,i)=>`<option ${i===1?'selected':''}>${u}</option>`).join('');run();};
  const run=()=>{const c=$('#cat').value,v=parseFloat($('#val').value)||0,f=$('#from').value,t=$('#to').value;let r;
    if(c==='Temperature'){const cels=f==='°C'?v:f==='°F'?(v-32)*5/9:v-273.15;r=t==='°C'?cels:t==='°F'?cels*9/5+32:cels+273.15;}
    else r=v*U[c][f]/U[c][t];
    $('#out').textContent=`${v} ${f} = ${(+r.toPrecision(10)).toLocaleString()} ${t}`;};
  $('#cat').onchange=fill;['val','from','to'].forEach(id=>$('#'+id).oninput=run);fill();
},
'invoice-generator'(p){
  p.innerHTML=`<div class="row"><div><label>Your business name</label><input type="text" id="biz" placeholder="Akmal Digital"></div>
  <div><label>Client name</label><input type="text" id="client" placeholder="Client name"></div>
  <div><label>Invoice #</label><input type="text" id="num" value="INV-001"></div>
  <div><label>Date</label><input type="date" id="date"></div></div>
  <label>Items — one per line: description, quantity, price</label>
  <textarea id="items" placeholder="Premium website, 1, 7999&#10;Hosting setup, 1, 0" style="min-height:90px"></textarea>
  <div class="row"><div><label>Currency</label><select id="cur"><option>Rs</option><option>$</option><option>€</option><option>£</option></select></div>
  <div><label>Tax %</label><input type="number" id="tax" value="0"></div></div>
  <br><button class="btn" id="go">🧾 Generate Invoice</button> <button class="btn ghost" id="print">🖨 Print / Save PDF</button>
  <div class="out" id="out" style="background:#fff;color:#111"></div>`;
  $('#date').value=new Date().toISOString().slice(0,10);
  const gen=()=>{const cur=$('#cur').value;let sub=0;
    const rows=$('#items').value.split('\n').filter(x=>x.trim()).map(line=>{
      const parts=line.split(',').map(s=>s.trim());const price=parseFloat(parts[parts.length-1])||0;
      const qty=parseFloat(parts[parts.length-2])||1;const desc=parts.slice(0,-2).join(', ')||parts[0];
      sub+=qty*price;return`<tr><td>${desc}</td><td>${qty}</td><td>${cur} ${price.toLocaleString()}</td><td>${cur} ${(qty*price).toLocaleString()}</td></tr>`;}).join('');
    const tax=sub*(+$('#tax').value||0)/100;
    $('#out').innerHTML=`<div style="display:flex;justify-content:space-between;flex-wrap:wrap"><div><div class="big">${$('#biz').value||'Your Business'}</div><div>Invoice ${$('#num').value} · ${$('#date').value}</div></div>
    <div style="text-align:right"><b>Billed to</b><br>${$('#client').value||'Client'}</div></div>
    <table><tr><th>Description</th><th>Qty</th><th>Price</th><th>Amount</th></tr>${rows||'<tr><td colspan=4>Add items above</td></tr>'}</table>
    <div style="text-align:right;margin-top:14px">Subtotal: ${cur} ${sub.toLocaleString()}<br>Tax: ${cur} ${tax.toLocaleString()}<br><b style="font-size:20px">Total: ${cur} ${(sub+tax).toLocaleString()}</b></div>`;};
  $('#go').onclick=gen;['biz','client','num','date','items','cur','tax'].forEach(id=>$('#'+id).oninput=gen);gen();
  $('#print').onclick=()=>{const w=window.open('','_blank');w.document.write(`<title>Invoice</title><body style="font-family:sans-serif;padding:40px">${$('#out').innerHTML}</body>`);w.document.close();w.print();};
},
'background-remover'(p){
  p.innerHTML=`<div class="drop" id="drop">✂️ Drop an image with a solid background<br><small>Best for product photos, logos and screenshots on white/plain backgrounds</small></div>
  <input type="file" id="file" accept="image/*" hidden>
  <div class="row"><div><label>Removal strength: <span id="tv">60</span></label><input type="range" id="tol" min="10" max="160" value="60" style="width:100%"></div></div>
  <div class="out" id="out"></div>`;
  let img=new Image(),name='image';
  const run=()=>{if(!img.src)return;const c=el('canvas');c.width=img.width;c.height=img.height;
    const ctx=c.getContext('2d');ctx.drawImage(img,0,0);
    const d=ctx.getImageData(0,0,c.width,c.height),px=d.data;
    const corners=[[0,0],[c.width-1,0],[0,c.height-1],[c.width-1,c.height-1]].map(([x,y])=>{const i=(y*c.width+x)*4;return[px[i],px[i+1],px[i+2]];});
    const bg=[0,1,2].map(k=>corners.reduce((s,c2)=>s+c2[k],0)/4);const tol=+$('#tol').value;$('#tv').textContent=tol;
    for(let i=0;i<px.length;i+=4){const dist=Math.hypot(px[i]-bg[0],px[i+1]-bg[1],px[i+2]-bg[2]);
      if(dist<tol)px[i+3]=0;else if(dist<tol*1.6)px[i+3]=Math.round(255*(dist-tol)/(tol*.6));}
    ctx.putImageData(d,0,0);
    $('#out').innerHTML=`<button class="btn" id="dl">⬇ Download PNG (transparent)</button><br><img class="preview" src="${c.toDataURL('image/png')}">`;
    $('#dl').onclick=()=>download(c.toDataURL('image/png'),name+'-no-bg.png');};
  const load=f=>{if(!f)return;name=f.name.replace(/\.[^.]+$/,'');img.onload=run;img.src=URL.createObjectURL(f);};
  $('#drop').onclick=()=>$('#file').click();$('#file').onchange=e=>load(e.target.files[0]);
  $('#drop').ondragover=e=>e.preventDefault();$('#drop').ondrop=e=>{e.preventDefault();load(e.dataTransfer.files[0]);};
  $('#tol').oninput=run;
}};

document.addEventListener('DOMContentLoaded',()=>{
  const slug=document.body.dataset.tool;
  if(!slug){renderHome();return;}
  const t=TOOLS.find(x=>x.slug===slug);
  $('#tool-title').textContent=t.icon+' '+t.name;$('#tool-desc').textContent=t.desc;
  IMPL[slug]($('#tool-body'));
  const rel=$('#related');TOOLS.filter(x=>x.slug!==slug).slice(0,4).forEach(x=>{
    const a=el('a','card',`<div class="icon">${x.icon}</div><h3>${x.name}</h3><p>${x.desc}</p>`);a.href='../'+x.slug+'/';rel.appendChild(a);});
});
