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
{slug:'background-remover',icon:'✂️',name:'Background Remover',desc:'Remove solid backgrounds from product photos and logos, free in your browser.',tag:'New'},
{slug:'compress-image-to-20kb',icon:'🪪',name:'Compress Image to 20KB',desc:"Resize photo to 20KB, 50KB or 100KB for passport, FPSC, PPSC and job forms \u2014 free, no upload.",tag:'Most searched'},
{slug:'image-to-pdf',icon:'🖼️',name:'Image to PDF Converter',desc:"Convert JPG and PNG images to one PDF free \u2014 no watermark, no upload, A4 pages.",tag:'Free'},
{slug:'marks-percentage-calculator',icon:'🎓',name:'Marks Percentage Calculator',desc:"Matric & FSc percentage and grade calculator for Pakistani boards \u2014 subject-wise or total marks.",tag:'Students'},
{slug:'age-calculator',icon:'🎂',name:'Age Calculator',desc:"Find your exact age in years, months and days from date of birth, plus next birthday countdown.",tag:'Free'},
{slug:'percentage-calculator',icon:'％',name:'Percentage Calculator',desc:"Find X% of Y, percentage increase/decrease and discount price instantly, with formulas.",tag:'Free'},
{slug:'cgpa-calculator',icon:'🏫',name:'CGPA Calculator',desc:"Semester GPA and CGPA calculator on the 4.0 scale with credit hours, plus CGPA to percentage.",tag:'Students'},
{slug:'emi-calculator',icon:'🏦',name:'EMI Calculator',desc:"Monthly installment, total markup and total payable for car, home and personal loans in Pakistan.",tag:'Finance'},
{slug:'whatsapp-link-generator',icon:'💬',name:'WhatsApp Link Generator',desc:"Create a wa.me click-to-chat link with pre-filled message and QR code for your business.",tag:'Business'},
{slug:'jpg-to-png',icon:'🔄',name:'JPG to PNG Converter',desc:"Convert JPG to PNG online free in your browser \u2014 no watermark, no upload, batch convert.",tag:'Free'},
{slug:'png-to-jpg',icon:'🔄',name:'PNG to JPG Converter',desc:"Convert PNG to JPG online free for smaller file size \u2014 no watermark, no upload.",tag:'Free'},
{slug:'gst-calculator',icon:'🧾',name:'GST Calculator',desc:"Add or remove GST/sales tax from any amount \u2014 Pakistan 18% preset plus custom rates.",tag:'Business'},
{slug:'zakat-calculator',icon:'🌙',name:'Zakat Calculator',desc:"Calculate Zakat at 2.5% on cash, gold, silver and business assets with nisab check, in rupees.",tag:'Finance'},
{slug:'electricity-bill-calculator',icon:'💡',name:'Electricity Bill Calculator',desc:"Estimate WAPDA/LESCO electricity bill from units \u2014 protected/unprotected slabs, GST and charges.",tag:'Pakistan'},
{slug:'bmi-calculator',icon:'⚖️',name:'BMI Calculator',desc:"Calculate Body Mass Index from height and weight with healthy weight range.",tag:'Health'},
{slug:'case-converter',icon:'Aa',name:'Case Converter',desc:"Convert text to UPPERCASE, lowercase, Title Case, Sentence case and more instantly.",tag:'Text'}];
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

function convertImg(p,mime,ext,from){
  p.innerHTML=`<div class="drop" id="drop">🔄 Drop ${from} images here or click to choose<br><small>Batch convert — processed locally, never uploaded</small></div>
  <input type="file" id="file" accept="image/*" multiple hidden>
  ${mime==='image/jpeg'?'<div class="row"><div><label>JPG quality: <span id="qv">88</span>%</label><input type="range" id="q" min="40" max="100" value="88" style="width:100%"></div></div>':''}
  <div class="out" id="out"></div>`;
  let files=[];
  const run=async()=>{if(!files.length)return;$('#out').innerHTML='Converting…';let html='';
    for(const f of files){try{const bmp=await createImageBitmap(f);const c=el('canvas');c.width=bmp.width;c.height=bmp.height;
      const x=c.getContext('2d');if(mime==='image/jpeg'){x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);}
      x.drawImage(bmp,0,0);const q=$('#q')?+$('#q').value/100:undefined;
      const blob=await new Promise(r=>c.toBlob(r,mime,q));const url=URL.createObjectURL(blob);
      const name=f.name.replace(/\.[^.]+$/,'')+'.'+ext;
      html+=`<div style="margin:10px 0"><b>${name}</b> <small>${(f.size/1024).toFixed(0)} KB → ${(blob.size/1024).toFixed(0)} KB</small> <button class="btn ghost dl" data-url="${url}" data-name="${name}">⬇ Download</button></div>`;
    }catch(e){html+=`<div style="color:#ff7b7b">Could not convert ${f.name}</div>`;}}
    $('#out').innerHTML=html;
    document.querySelectorAll('.dl').forEach(b=>b.onclick=()=>download(b.dataset.url,b.dataset.name));};
  const load=fs=>{files=[...fs].filter(f=>f.type.startsWith('image/'));run();};
  $('#drop').onclick=()=>$('#file').click();$('#file').onchange=e=>load(e.target.files);
  $('#drop').ondragover=e=>e.preventDefault();$('#drop').ondrop=e=>{e.preventDefault();load(e.dataTransfer.files);};
  const q=$('#q');if(q)q.oninput=()=>{$('#qv').textContent=q.value;run();};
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
},
'compress-image-to-20kb'(p){
  p.innerHTML=`<div class="drop" id="drop">🪪 Drop your photo here or click to choose<br><small>JPG · PNG · WebP — processed locally, never uploaded</small></div>
  <input type="file" id="file" accept="image/*" hidden>
  <div class="row"><div><label>Target size</label><select id="target"><option value="20" selected>20 KB (passport)</option><option value="10">10 KB (signature)</option><option value="25">25 KB (PPSC)</option><option value="30">30 KB (FPSC)</option><option value="50">50 KB (job forms)</option><option value="100">100 KB</option><option value="200">200 KB</option></select></div>
  <div><label>Custom target (KB, optional)</label><input type="number" id="custom" placeholder="e.g. 15"></div>
  <div><label>Dimensions</label><select id="dims"><option value="0">Keep original ratio</option><option value="passport">Passport 350×467 px</option><option value="600">Max width 600 px</option><option value="413">413×531 px (35×45mm @300dpi)</option></select></div></div>
  <div class="out" id="out"></div>`;
  let img=new Image(),orig=0,name='photo';
  const run=()=>{if(!img.src)return;const targetKB=+$('#custom').value||+$('#target').value;const target=targetKB*1024;
    let W=img.width,H=img.height;const d=$('#dims').value;
    if(d==='passport'){W=350;H=467;}else if(d==='413'){W=413;H=531;}else if(d==='600'&&W>600){H=Math.round(H*600/W);W=600;}
    const draw=(w,h)=>{const c=el('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);
      const sc=Math.max(w/img.width,h/img.height);const dw=img.width*sc,dh=img.height*sc;
      x.drawImage(img,(w-dw)/2,(h-dh)/2,dw,dh);return c;};
    let c=draw(W,H),scale=1,best=null;
    const attempt=(q,cb)=>c.toBlob(b=>cb(b),'image/jpeg',q);
    const finish=b=>{const url=URL.createObjectURL(b);
      $('#out').innerHTML=`<b>Original:</b> ${(orig/1024).toFixed(0)} KB → <b>New:</b> ${(b.size/1024).toFixed(1)} KB <b style="color:${b.size<=target?'#5dffa0':'#ffd75d'}">${b.size<=target?'✓ under '+targetKB+' KB':'— smallest possible at this size, try smaller dimensions'}</b> · ${c.width}×${c.height} px<br><br><button class="btn" id="dl">⬇ Download ${targetKB}KB photo (JPG)</button><br><img class="preview" src="${url}">`;
      $('#dl').onclick=()=>download(url,name+'-'+targetKB+'kb.jpg');};
    const search=(lo,hi,n)=>{if(n<=0){finish(best);return;}const q=(lo+hi)/2;
      attempt(q,b=>{if(b.size<=target){best=b;search(q,hi,n-1);}else{if(!best||b.size<best.size)best=b;search(lo,q,n-1);}});};
    attempt(0.92,b=>{if(b.size<=target){best=b;finish(b);}
      else attempt(0.3,b2=>{if(b2.size>target&&d==='0'&&scale===1){scale=Math.sqrt(target/b2.size)*0.95;c=draw(Math.max(50,Math.round(W*scale)),Math.max(50,Math.round(H*scale)));}best=b2;search(0.05,0.92,9);});});
  };
  const load=f=>{if(!f)return;orig=f.size;name=f.name.replace(/\.[^.]+$/,'');img.onload=run;img.src=URL.createObjectURL(f);};
  $('#drop').onclick=()=>$('#file').click();$('#file').onchange=e=>load(e.target.files[0]);
  $('#drop').ondragover=e=>e.preventDefault();$('#drop').ondrop=e=>{e.preventDefault();load(e.dataTransfer.files[0]);};
  ['target','custom','dims'].forEach(id=>$('#'+id).oninput=run);
},
'image-to-pdf'(p){
  p.innerHTML=`<div class="drop" id="drop">🖼️ Drop images here or click to choose<br><small>JPG · PNG — each image becomes one A4 page, never uploaded</small></div>
  <input type="file" id="file" accept="image/*" multiple hidden><div class="out" id="out"></div>
  <br><button class="btn" id="go" disabled style="opacity:.5">Convert to PDF</button>`;
  let files=[];
  const show=()=>{$('#out').innerHTML=files.length?files.map((f,i)=>`${i+1}. ${f.name} <small>(${(f.size/1024).toFixed(0)} KB)</small>`).join('<br>'):'';
    $('#go').disabled=!files.length;$('#go').style.opacity=files.length?1:.5;};
  const add=fs=>{files=[...files,...fs].filter(f=>f.type.startsWith('image/'));show();};
  $('#drop').onclick=()=>$('#file').click();$('#file').onchange=e=>add([...e.target.files]);
  $('#drop').ondragover=e=>e.preventDefault();$('#drop').ondrop=e=>{e.preventDefault();add([...e.dataTransfer.files]);};
  $('#go').onclick=async()=>{$('#go').textContent='Converting…';
    try{const {PDFDocument}=window.PDFLib;const pdf=await PDFDocument.create();
      for(const f of files){const bmp=await createImageBitmap(f);
        const c=el('canvas');c.width=bmp.width;c.height=bmp.height;c.getContext('2d').drawImage(bmp,0,0);
        const jpg=await new Promise(r=>c.toBlob(r,'image/jpeg',0.9));
        const emb=await pdf.embedJpg(await jpg.arrayBuffer());
        const page=pdf.addPage([595,842]);const sc=Math.min(555/emb.width,802/emb.height);
        page.drawImage(emb,{x:(595-emb.width*sc)/2,y:(842-emb.height*sc)/2,width:emb.width*sc,height:emb.height*sc});}
      const bytes=await pdf.save();const url=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
      $('#out').innerHTML+=`<br><br><b style="color:#5dffa0">✓ Done — ${files.length} page(s), no watermark.</b><br><br><button class="btn" id="dl">⬇ Download PDF</button>`;
      $('#dl').onclick=()=>download(url,'toolforge-images.pdf');
    }catch(e){$('#out').innerHTML+='<br><b style="color:#ff7b7b">Could not convert one image. Try JPG/PNG files.</b>';}
    $('#go').textContent='Convert to PDF';};
},
'marks-percentage-calculator'(p){
  p.innerHTML=`<div class="row"><div><label>Obtained marks</label><input type="number" id="obt" value="850"></div>
  <div><label>Total marks</label><input type="number" id="tot" value="1100"></div></div>
  <div class="out big" id="out"></div><div class="out" id="detail"></div>
  <h3 style="margin-top:24px">Subject-wise (optional)</h3><div id="subs"></div>
  <button class="btn ghost" id="add">+ Add subject</button>`;
  const grade=pc=>pc>=96?'A++':pc>=91?'A+':pc>=86?'A':pc>=81?'B++':pc>=76?'B+':pc>=71?'B':pc>=61?'C+':pc>=51?'C':pc>=40?'D':'U (Fail)';
  const run=()=>{const o=+$('#obt').value||0,t=+$('#tot').value||0;if(!t)return;const pc=o/t*100;
    $('#out').innerHTML=`${pc.toFixed(2)}% &nbsp;<span style="color:#7ee7ff">Grade ${grade(pc)}</span>`;
    const bands=[96,91,86,81,76,71,61,51,40];const next=bands.filter(b=>pc<b).pop();
    $('#detail').innerHTML=`${o} out of ${t} marks.`+(next?` You needed <b>${Math.ceil(next*t/100)-o} more marks</b> for ${next}% (Grade ${grade(next)}).`:' Top band — excellent!');};
  const addSub=()=>{const d=el('div','row',`<div><label>Subject</label><input type="text" class="sn" placeholder="e.g. Maths"></div><div><label>Obtained</label><input type="number" class="so"></div><div><label>Total</label><input type="number" class="st" value="100"></div><div><label>%</label><div class="out sp" style="margin:0">—</div></div>`);
    $('#subs').appendChild(d);
    d.querySelectorAll('input').forEach(i=>i.oninput=()=>{const o=+d.querySelector('.so').value,t=+d.querySelector('.st').value;
      d.querySelector('.sp').textContent=t?(o/t*100).toFixed(1)+'%':'—';
      let O=0,T=0;document.querySelectorAll('#subs .row').forEach(r=>{O+=+r.querySelector('.so').value||0;T+=+r.querySelector('.st').value||0;});
      if(T){$('#obt').value=O;$('#tot').value=T;run();}});};
  $('#add').onclick=addSub;['obt','tot'].forEach(id=>$('#'+id).oninput=run);run();
},
'age-calculator'(p){
  p.innerHTML=`<div class="row"><div><label>Date of birth</label><input type="date" id="dob"></div>
  <div><label>Age as of</label><input type="date" id="asof"></div></div><div class="out big" id="out"></div><div class="out" id="detail"></div>`;
  $('#asof').value=new Date().toISOString().slice(0,10);
  const run=()=>{if(!$('#dob').value)return;const d=new Date($('#dob').value+'T00:00'),a=new Date($('#asof').value+'T00:00');
    if(a<d){$('#out').textContent='Date of birth is after the selected date.';$('#detail').textContent='';return;}
    let y=a.getFullYear()-d.getFullYear(),m=a.getMonth()-d.getMonth(),days=a.getDate()-d.getDate();
    if(days<0){m--;days+=new Date(a.getFullYear(),a.getMonth(),0).getDate();}
    if(m<0){y--;m+=12;}
    const totalDays=Math.floor((a-d)/864e5);
    let nb=new Date(a.getFullYear(),d.getMonth(),d.getDate());if(nb<=a)nb=new Date(a.getFullYear()+1,d.getMonth(),d.getDate());
    const toB=Math.ceil((nb-a)/864e5);
    $('#out').innerHTML=`${y} years, ${m} months, ${days} days`;
    $('#detail').innerHTML=`Total: <b>${totalDays.toLocaleString()} days</b> (${(totalDays*24).toLocaleString()} hours) lived · Next birthday in <b>${toB} day(s)</b> — you will turn ${y+ (toB===0?0:1)}.`;};
  ['dob','asof'].forEach(id=>$('#'+id).oninput=run);
},
'percentage-calculator'(p){
  p.innerHTML=`<label>Calculation</label><select id="mode"><option value="of">What is X% of Y?</option><option value="what">X is what percent of Y?</option><option value="change">Percentage increase / decrease (old → new)</option><option value="discount">Discount: price and % off</option></select>
  <div class="row"><div><label id="l1">X (%)</label><input type="number" id="a" value="20"></div><div><label id="l2">Y</label><input type="number" id="b" value="500"></div></div>
  <div class="out big" id="out"></div><div class="out" id="formula"></div>`;
  const labels={of:['X (%)','Y'],what:['X (part)','Y (whole)'],change:['Old value','New value'],discount:['Price','Discount (%)']};
  const run=()=>{const mode=$('#mode').value,a=+$('#a').value||0,b=+$('#b').value||0;
    $('#l1').textContent=labels[mode][0];$('#l2').textContent=labels[mode][1];let r='',f='';
    if(mode==='of'){r=(a*b/100).toLocaleString();f=`${a}% of ${b} = ${b} × ${a} ÷ 100`;}
    if(mode==='what'){r=b?(a/b*100).toFixed(2)+'%':'—';f=`${a} ÷ ${b} × 100`;}
    if(mode==='change'){const pc=a?(b-a)/a*100:0;r=(pc>=0?'+':'')+pc.toFixed(2)+'% '+(pc>=0?'(increase)':'(decrease)');f=`(${b} − ${a}) ÷ ${a} × 100`;}
    if(mode==='discount'){const off=a*b/100;r='Rs '+(a-off).toLocaleString();f=`Discount Rs ${off.toLocaleString()} (${b}% of Rs ${a.toLocaleString()})`;}
    $('#out').textContent=r;$('#formula').textContent='Formula: '+f;};
  ['mode','a','b'].forEach(id=>$('#'+id).oninput=run);run();
},
'cgpa-calculator'(p){
  p.innerHTML=`<div id="subs"></div><button class="btn ghost" id="add">+ Add subject</button>
  <div class="row" style="margin-top:16px"><div><label>Previous CGPA (optional)</label><input type="number" step="0.01" id="pcgpa" placeholder="e.g. 3.20"></div>
  <div><label>Completed credit hours</label><input type="number" id="pch" placeholder="e.g. 60"></div></div>
  <div class="out big" id="out"></div><div class="out" id="detail"></div>`;
  const addSub=(cr,gp)=>{const d=el('div','row',`<div><label>Subject</label><input type="text" placeholder="e.g. Calculus"></div><div><label>Credit hours</label><input type="number" class="cr" value="${cr||3}"></div><div><label>Grade points (4.0)</label><select class="gp">${[['A',4],['A−',3.7],['B+',3.3],['B',3],['B−',2.7],['C+',2.3],['C',2],['C−',1.7],['D',1],['F',0]].map(([g,v])=>`<option value="${v}" ${v===(gp??3.3)?'selected':''}>${g} (${v})</option>`).join('')}</select></div>`);
    $('#subs').appendChild(d);d.querySelectorAll('input,select').forEach(i=>i.oninput=run);};
  const run=()=>{let pts=0,cr=0;document.querySelectorAll('#subs .row').forEach(r=>{const c=+r.querySelector('.cr').value||0;cr+=c;pts+=c*(+r.querySelector('.gp').value);});
    if(!cr){$('#out').textContent='Add subjects to calculate GPA.';return;}
    const gpa=pts/cr;let html=`Semester GPA: <span style="color:#7ee7ff">${gpa.toFixed(2)}</span> <small>(${cr} credit hours)</small>`;
    const pc=+$('#pcgpa').value,ph=+$('#pch').value;let det=`Approximate percentage: <b>${(gpa/4*100).toFixed(1)}%</b> (GPA ÷ 4 × 100; university tables may differ).`;
    if(pc&&ph){const cgpa=(pc*ph+pts)/(ph+cr);html+=`<br>Updated CGPA: <span style="color:#5dffa0">${cgpa.toFixed(2)}</span>`;
      det+=`<br>CGPA percentage ≈ <b>${(cgpa/4*100).toFixed(1)}%</b> over ${ph+cr} total credit hours.`;}
    $('#out').innerHTML=html;$('#detail').innerHTML=det;};
  $('#add').onclick=()=>addSub();['pcgpa','pch'].forEach(id=>$('#'+id).oninput=run);
  addSub(3,4);addSub(3,3.3);addSub(2,3.7);addSub(3,3);run();
},
'emi-calculator'(p){
  p.innerHTML=`<div class="row"><div><label>Loan amount (Rs)</label><input type="number" id="amt" value="2000000"></div>
  <div><label>Annual markup / interest (%)</label><input type="number" step="0.1" id="rate" value="18"></div>
  <div><label>Tenure (years)</label><input type="number" step="0.5" id="yrs" value="5"></div></div>
  <div class="out big" id="out"></div><div class="out" id="detail"></div>`;
  const fmt=n=>'Rs '+Math.round(n).toLocaleString();
  const run=()=>{const P=+$('#amt').value||0,annual=+$('#rate').value||0,n=Math.round((+$('#yrs').value||0)*12);
    if(!P||!n)return;const r=annual/1200;
    const emi=r?P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1):P/n;
    const total=emi*n;
    $('#out').innerHTML=`Monthly EMI: <span style="color:#7ee7ff">${fmt(emi)}</span>`;
    let bal=P,rows='';
    for(let yr=1;yr<=Math.ceil(n/12);yr++){let paid=0;for(let m=0;m<12&&(yr-1)*12+m<n;m++){const interest=bal*r;const principal=emi-interest;bal-=principal;paid+=emi;}
      rows+=`<tr><td>Year ${yr}</td><td>${fmt(paid)}</td><td>${fmt(Math.max(0,bal))}</td></tr>`;}
    $('#detail').innerHTML=`Total payable: <b>${fmt(total)}</b> · Total markup/interest: <b>${fmt(total-P)}</b> over ${n} months.<br><small>Estimate only — bank fees, insurance and official schedule are final.</small><table><tr><th>Period</th><th>Paid</th><th>Balance left</th></tr>${rows}</table>`;};
  ['amt','rate','yrs'].forEach(id=>$('#'+id).oninput=run);run();
},
'whatsapp-link-generator'(p){
  p.innerHTML=`<div class="row"><div><label>WhatsApp number (country code + number)</label><input type="text" id="num" placeholder="923001234567"></div></div>
  <label>Pre-filled message (optional)</label><textarea id="msg" placeholder="Assalam-o-Alaikum, I want to order…" style="min-height:70px"></textarea>
  <br><button class="btn" id="go">Create WhatsApp Link</button> <button class="btn ghost" id="cp">Copy link</button>
  <div class="out" id="out" style="word-break:break-all"></div><div class="out" id="qr" style="text-align:center"></div>`;
  const gen=()=>{const num=$('#num').value.replace(/\D/g,'');if(num.length<10){$('#out').innerHTML='<b style="color:#ffd75d">Enter full number with country code, e.g. 923001234567</b>';$('#qr').innerHTML='';return;}
    const msg=$('#msg').value.trim();const link='https://wa.me/'+num+(msg?'?text='+encodeURIComponent(msg):'');
    $('#out').innerHTML=`<a class="inlink" href="${link}" target="_blank" rel="noopener">${link}</a>`;
    $('#qr').innerHTML='';if(window.QRCode){new QRCode($('#qr'),{text:link,width:220,height:220});
      setTimeout(()=>{const c=$('#qr canvas');if(c)$('#qr').innerHTML+='<br><button class="btn ghost" id="dlqr">⬇ Download QR PNG</button>';
        const b=$('#dlqr');if(b)b.onclick=()=>download(c.toDataURL('image/png'),'whatsapp-qr.png');},80);}};
  $('#go').onclick=gen;['num','msg'].forEach(id=>$('#'+id).oninput=gen);
  $('#cp').onclick=e=>{const a=$('#out a');if(a)copyText(a.href,e.target);};
},
'jpg-to-png'(p){convertImg(p,'image/png','png','JPG');},
'png-to-jpg'(p){convertImg(p,'image/jpeg','jpg','PNG');},
'gst-calculator'(p){
  p.innerHTML=`<div class="row"><div><label>Amount (Rs)</label><input type="number" id="amt" value="10000"></div>
  <div><label>GST rate (%)</label><select id="rate"><option value="18" selected>18% (Pakistan standard)</option><option value="5">5%</option><option value="12">12% (India)</option><option value="28">28% (India)</option><option value="0">0%</option></select></div>
  <div><label>Custom rate (%)</label><input type="number" step="0.1" id="custom" placeholder="optional"></div>
  <div><label>Mode</label><select id="mode"><option value="add">Add GST to amount</option><option value="remove">Remove GST from total</option></select></div></div>
  <div class="out big" id="out"></div><div class="out" id="detail"></div>`;
  const fmt=n=>'Rs '+n.toLocaleString(undefined,{maximumFractionDigits:2});
  const run=()=>{const amt=+$('#amt').value||0;const rate=$('#custom').value!==''?+$('#custom').value:+$('#rate').value;
    let base,gst,total;
    if($('#mode').value==='add'){base=amt;gst=amt*rate/100;total=amt+gst;}
    else{total=amt;base=amt/(1+rate/100);gst=total-base;}
    $('#out').innerHTML=`Total: <span style="color:#7ee7ff">${fmt(total)}</span>`;
    $('#detail').innerHTML=`Base amount: <b>${fmt(base)}</b> · GST (${rate}%): <b>${fmt(gst)}</b> · Total: <b>${fmt(total)}</b>`;};
  ['amt','rate','custom','mode'].forEach(id=>$('#'+id).oninput=run);run();
},
'zakat-calculator'(p){
  p.innerHTML=`<div class="row"><div><label>Cash & bank savings (Rs)</label><input type="number" id="cash" value="0"></div>
  <div><label>Gold (tola)</label><input type="number" step="0.1" id="gold" value="0"></div>
  <div><label>Silver (tola)</label><input type="number" step="0.1" id="silver" value="0"></div>
  <div><label>Business stock / assets (Rs)</label><input type="number" id="biz" value="0"></div>
  <div><label>Money owed to you (Rs)</label><input type="number" id="recv" value="0"></div>
  <div><label>Debts to pay now (Rs)</label><input type="number" id="debt" value="0"></div>
  <div><label>Gold rate today (Rs per tola)</label><input type="number" id="grate" placeholder="Enter today's rate"></div>
  <div><label>Silver rate (Rs per tola)</label><input type="number" id="srate" placeholder="optional"></div></div>
  <div class="out big" id="out"></div><div class="out" id="detail"></div>`;
  const fmt=n=>'Rs '+Math.round(n).toLocaleString();
  const run=()=>{const v=id=>+$('#'+id).value||0;
    const goldVal=v('gold')*v('grate'),silverVal=v('silver')*v('srate');
    const wealth=v('cash')+goldVal+silverVal+v('biz')+v('recv')-v('debt');
    const nisab=v('grate')?7.5*v('grate'):0;
    if(!v('grate')){$('#out').innerHTML='Enter today\'s gold rate per tola to check nisab.';$('#detail').textContent='';return;}
    const due=wealth>=nisab;
    $('#out').innerHTML=due?`Zakat payable: <span style="color:#5dffa0">${fmt(wealth*0.025)}</span>`:`<span style="color:#ffd75d">Below nisab — Zakat not due on this wealth</span>`;
    $('#detail').innerHTML=`Zakatable wealth: <b>${fmt(Math.max(0,wealth))}</b> · Nisab (7.5 tola gold): <b>${fmt(nisab)}</b> · Rate 2.5%.<br><small>Calculator only, not a fatwa. For jewellery in use, PF, shares etc., consult a qualified scholar.</small>`;};
  ['cash','gold','silver','biz','recv','debt','grate','srate'].forEach(id=>$('#'+id).oninput=run);run();
},
'electricity-bill-calculator'(p){
  p.innerHTML=`<div class="row"><div><label>Units consumed</label><input type="number" id="units" value="180"></div>
  <div><label>Consumer type</label><select id="type"><option value="auto">Auto (protected if ≤200)</option><option value="protected">Protected</option><option value="unprotected">Unprotected</option></select></div>
  <div><label>GST (%)</label><input type="number" step="0.1" id="gst" value="18"></div>
  <div><label>Fixed/other charges (Rs)</label><input type="number" id="fixed" value="200"></div></div>
  <div class="out big" id="out"></div><div class="out" id="detail"></div>`;
  const fmt=n=>'Rs '+Math.round(n).toLocaleString();
  const slabs={protected:[[100,7.74],[200,10.06]],unprotected:[[100,22.44],[200,28.91],[300,33.10],[400,36.46],[500,38.95],[700,41.92],[1e9,47.20]]};
  const run=()=>{const u=+$('#units').value||0;let type=$('#type').value;
    if(type==='auto')type=u<=200?'protected':'unprotected';
    let left=u,prev=0,energy=0,rows='';
    for(const [cap,rate] of slabs[type]){if(left<=0)break;const inSlab=Math.min(left,cap-prev);
      energy+=inSlab*rate;rows+=`<tr><td>${prev+1}–${cap===1e9?'above':cap} units</td><td>${inSlab}</td><td>Rs ${rate}</td><td>${fmt(inSlab*rate)}</td></tr>`;
      left-=inSlab;prev=cap;}
    const gst=energy*(+$('#gst').value||0)/100,fixed=+$('#fixed').value||0,total=energy+gst+fixed;
    $('#out').innerHTML=`Estimated bill: <span style="color:#7ee7ff">${fmt(total)}</span> <small>(${type}, ${u} units)</small>`;
    $('#detail').innerHTML=`<table><tr><th>Slab</th><th>Units</th><th>Rate</th><th>Amount</th></tr>${rows}</table>
    Energy charges: <b>${fmt(energy)}</b> · GST: <b>${fmt(gst)}</b> · Fixed/other: <b>${fmt(fixed)}</b><br>
    <small>Estimate only (slab rates approx. 2025-26, editable via your bill). FPA, quarterly adjustment, TV fee and arrears are extra — your printed bill is final. Crossing 200 units removes protected status and raises the bill sharply.</small>`;};
  ['units','type','gst','fixed'].forEach(id=>$('#'+id).oninput=run);run();
},
'bmi-calculator'(p){
  p.innerHTML=`<div class="row"><div><label>Height (cm)</label><input type="number" id="h" value="170"></div>
  <div><label>Weight (kg)</label><input type="number" step="0.1" id="w" value="68"></div></div>
  <div class="out big" id="out"></div><div class="out" id="detail"></div>`;
  const run=()=>{const h=(+$('#h').value||0)/100,w=+$('#w').value||0;if(!h||!w)return;
    const bmi=w/(h*h);const cat=bmi<18.5?'Underweight':bmi<25?'Healthy':bmi<30?'Overweight':'Obese';
    const col=bmi<18.5?'#ffd75d':bmi<25?'#5dffa0':bmi<30?'#ffb35d':'#ff7b7b';
    $('#out').innerHTML=`BMI ${bmi.toFixed(1)} — <span style="color:${col}">${cat}</span>`;
    $('#detail').innerHTML=`Healthy weight range for your height: <b>${(18.5*h*h).toFixed(1)}–${(24.9*h*h).toFixed(1)} kg</b>. BMI is a screening tool, not a diagnosis.`;};
  ['h','w'].forEach(id=>$('#'+id).oninput=run);run();
},
'case-converter'(p){
  p.innerHTML=`<label>Your text</label><textarea id="txt" placeholder="Type or paste text here…"></textarea>
  <div style="display:flex;flex-wrap:wrap;gap:8px;margin:12px 0">${['UPPERCASE','lowercase','Title Case','Sentence case','aLtErNaTiNg','camelCase','snake_case','kebab-case'].map(c=>`<button class="btn ghost cc" data-c="${c}">${c}</button>`).join('')}</div>
  <div class="out" id="out" style="white-space:pre-wrap"></div><br><button class="btn" id="cp">Copy result</button>`;
  const conv=(t,c)=>{switch(c){
    case 'UPPERCASE':return t.toUpperCase();
    case 'lowercase':return t.toLowerCase();
    case 'Title Case':return t.toLowerCase().replace(/\b\w/g,s=>s.toUpperCase());
    case 'Sentence case':return t.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g,s=>s.toUpperCase());
    case 'aLtErNaTiNg':return [...t].map((s,i)=>i%2?s.toUpperCase():s.toLowerCase()).join('');
    case 'camelCase':return t.toLowerCase().replace(/[^a-z0-9]+(.)/g,(m,s)=>s.toUpperCase()).replace(/^./,s=>s.toLowerCase());
    case 'snake_case':return t.trim().toLowerCase().replace(/[^a-z0-9]+/g,'_');
    case 'kebab-case':return t.trim().toLowerCase().replace(/[^a-z0-9]+/g,'-');}};
  document.querySelectorAll('.cc').forEach(b=>b.onclick=()=>{$('#out').textContent=conv($('#txt').value,b.dataset.c);});
  $('#cp').onclick=e=>copyText($('#out').textContent,e.target);
}};

document.addEventListener('DOMContentLoaded',()=>{
  const slug=document.body.dataset.tool;
  if(!slug){renderHome();return;}
  const t=TOOLS.find(x=>x.slug===slug);
  $('#tool-title').textContent=t.icon+' '+t.name;$('#tool-desc').textContent=t.desc;
  IMPL[slug]($('#tool-body'));
  const rel=$('#related');if(rel&&rel.children.length)return;TOOLS.filter(x=>x.slug!==slug).slice(0,4).forEach(x=>{
    const a=el('a','card',`<div class="icon">${x.icon}</div><h3>${x.name}</h3><p>${x.desc}</p>`);a.href='../'+x.slug+'/';rel.appendChild(a);});
});
