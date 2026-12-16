(()=>{
'use strict';
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const WA='919712210014',MAIL='info@pineappleauto.in';
const mk=(p,t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;p.appendChild(n);return n};

/* ---------- Navigation ---------- */
const nav=$('#nav'),links=$('#links'),burger=$('#burger');
burger.onclick=()=>{const o=links.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
$$('a',links).forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');burger.setAttribute('aria-expanded','false')}));
addEventListener('scroll',()=>nav.classList.toggle('sc',scrollY>20),{passive:true});
const navObs=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;
 const id=['tools'].includes(e.target.id)?'solutions':['why','process'].includes(e.target.id)?'portfolio':e.target.id;
 $$('a:not(.btn)',links).forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+id))}),{rootMargin:'-45% 0px -50% 0px'});
$$('main section[id]').forEach(s=>navObs.observe(s));

/* ---------- Scroll reveal ---------- */
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target)}}),{threshold:.12});
const reveal=()=>$$('.rv:not(.in)').forEach(n=>rv.observe(n));


const G=(x,y,r,rev)=>`<g class="spin${rev?' r':''}" style="transform-origin:${x}px ${y}px"><circle class="t" cx="${x}" cy="${y}" r="${r}" stroke-dasharray="${(r*0.5).toFixed(1)} ${(r*0.5).toFixed(1)}"/><circle cx="${x}" cy="${y}" r="${r-8}"/><circle cx="${x}" cy="${y}" r="4"/></g>`;
const SV_=b=>`<svg viewBox="0 0 120 80" class="px" aria-hidden="true">${b}</svg>`;
const ICON={
 spm:SV_('<path d="M28 72V10h64v62M18 72h84"/><g class="ud"><rect x="50" y="14" width="20" height="28"/><path d="M45 42h30"/></g><rect x="46" y="60" width="28" height="12"/>'),
 auto:SV_('<path d="M28 72h44"/><g class="a1" style="transform-origin:50px 72px"><path d="M50 72V34"/><circle cx="50" cy="34" r="4"/><g class="a2" style="transform-origin:50px 34px"><path d="M50 34L90 26"/><path d="M90 26v14M83 40h14"/></g></g>'),
 cad:SV_('<path d="M60 8l32 18v32L60 76 28 58V26z"/><path class="dash" d="M60 42L28 26M60 42l32-16M60 42v34"/><circle class="pulse" cx="60" cy="42" r="3"/><path class="dm" d="M20 80h80"/>'),
 fix:SV_('<path d="M14 72h92"/><rect x="34" y="56" width="44" height="16"/><path d="M96 72V24H64"/><g class="ud2"><path d="M64 24v26M56 50h16"/></g>'),
 mach:SV_(G(42,38,20)+G(80,52,13,1)+'<path class="dash" d="M10 76h100"/>'),
 cons:SV_('<path class="dash" d="M26 56L60 22l34 34"/><circle cx="26" cy="56" r="8"/><circle cx="60" cy="22" r="8"/><circle cx="94" cy="56" r="8"/><path d="M56 22l3 3 6-6"/><circle class="pulse" cx="60" cy="60" r="3"/>')};
const HERO=`<svg viewBox="0 0 480 360" role="img" aria-label="Animated robotic arm on a conveyor line"><defs><radialGradient id="gl"><stop offset="0" stop-color="#2583FF" stop-opacity=".3"/><stop offset="1" stop-color="#2583FF" stop-opacity="0"/></radialGradient></defs>
<circle cx="240" cy="170" r="170" fill="url(#gl)"/><g class="px">${G(96,96,34)}<path class="dm" d="M40 150h112M96 40v112"/>
<path d="M40 312h400M40 326h400"/><path class="dash" d="M40 319h400"/>
<g class="bx"><rect x="30" y="278" width="40" height="34"/><path d="M30 290h40"/></g><g class="bx" style="animation-delay:-2.4s"><rect x="30" y="278" width="40" height="34"/><path d="M30 290h40"/></g><g class="bx" style="animation-delay:-4.8s"><rect x="30" y="278" width="40" height="34"/><path d="M30 290h40"/></g>
<path d="M290 312h70M305 312v-20h40v20"/><g class="a1" style="transform-origin:325px 292px"><path d="M325 292V190"/><circle cx="325" cy="190" r="7"/><g class="a2" style="transform-origin:325px 190px"><path d="M325 190L215 168"/><path d="M215 168v34M203 202h24"/></g></g>
<path class="dm" d="M380 190h60M380 312h60M430 190v122"/><text x="388" y="258" fill="#A7B3C5" font-size="11" stroke="none" font-family="monospace">H 122</text></g></svg>`;
const IC={'Special Purpose Machines':'spm','Automation Systems':'auto','Fixtures and Tooling':'fix','CAD Models':'cad','Machine Development':'mach'};
$('#art').innerHTML=HERO;$$('#about .bp').forEach(b=>b.innerHTML=ICON[b.dataset.i]);
$$('#services .bp').forEach((b,i)=>b.innerHTML=ICON[['spm','auto','cad','fix','mach','cons'][i]]+'<span>0'+(i+1)+'</span>');
addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.card');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')}
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&innerWidth>900)$('#art').style.transform=`translate(${(e.clientX/innerWidth-.5)*-14}px,${(e.clientY/innerHeight-.5)*-10}px)`},{passive:true});
/* ---------- Static content rendered from data ---------- */
const SOL=[['Production automation','Automating repetitive production steps to reduce manual dependency.'],['Assembly automation','Press-fit, fastening, insertion and sub-assembly stations.'],['Material handling','Feeding, transfer, loading and unloading systems.'],['Inspection & testing','Gauging, vision and functional checking stations.'],['Custom machine development','Machines built for processes that standard equipment cannot cover.'],['Production fixtures','Locating, clamping and checking fixtures for repeatable operations.'],['Process improvement','Reviewing a manufacturing process to identify where engineering can help.']];
SOL.forEach(([t,d])=>{const c=mk($('#solgrid'),'div','sol rv');mk(c,'h3','',t);mk(c,'p','',d)});
const WHY=[['Application-focused engineering','Each solution starts from your part and process.'],['Customised machine solutions','Equipment specified around your requirement.'],['Technical design capability','CAD modelling and detailed engineering design.'],['Manufacturing-oriented thinking','Designs that consider build, assembly and maintenance.'],['Productivity and efficiency focus','Solutions aimed at your improvement objective.'],['Project-specific support','Engineering input matched to the scope of your project.']];
WHY.forEach(([t,d],i)=>{const c=mk($('#whygrid'),'div','card rv');const b=mk(c,'div','in');mk(b,'h3','',t);mk(b,'p','',d)});
const PROC=[['Requirement Understanding','Part, process, volumes and constraints.'],['Concept Development','Options and a proposed approach.'],['Engineering Design','3D models and manufacturing drawings.'],['Development & Manufacturing','Fabrication, sourcing and assembly.'],['Testing & Validation','Trials against the agreed requirement.'],['Project Handover','Delivery with documentation and support.']];
PROC.forEach(([t,d],i)=>{const s=mk($('#proc'),'div','step');s.style.setProperty('--d',(i*.35)+'s');mk(s,'div','n','0'+(i+1));mk(s,'h3','',t);mk(s,'p','',d)});
const PJ=[['Special Purpose Machines','SPM concept A','Placeholder for a dedicated machine project.'],['Special Purpose Machines','SPM concept B','Placeholder for a second machine project.'],['Automation Systems','Assembly station','Placeholder for an automation system.'],['Fixtures and Tooling','Welding fixture','Placeholder for a fixture project.'],['CAD Models','Assembly model','Placeholder for a 3D CAD render.'],['Machine Development','Custom machine','Placeholder for a machine development project.']];
const cats=['All',...new Set(PJ.map(p=>p[0]))],dlg=$('#dlg');
const drawP=cat=>{const g=$('#pgrid');g.innerHTML='';PJ.filter(p=>cat==='All'||p[0]===cat).forEach(([c,t,d])=>{const b=mk(g,'button','pj');b.type='button';mk(b,'div','bp').innerHTML=ICON[IC[c]];const i=mk(b,'div','in');mk(i,'small','',c);mk(i,'h3','',t);mk(i,'p','',d);
 b.onclick=()=>{$('#d-c').textContent=c;$('#d-t').textContent=t;$('#d-d').textContent=d;$('#d-q').dataset.svc='';dlg.showModal()}})};
cats.forEach((c,i)=>{const b=mk($('#filters'),'button',i?'':'on',c);b.type='button';b.onclick=()=>{$$('#filters button').forEach(x=>x.classList.toggle('on',x===b));drawP(c)}});
drawP('All');$('#d-x').onclick=()=>dlg.close();$('#d-q').onclick=()=>dlg.close();
reveal();

/* ---------- Service cards ---------- */
$$('.more').forEach(b=>b.onclick=()=>{const d=b.nextElementSibling,o=d.classList.toggle('open');b.setAttribute('aria-expanded',o)});
const toForm=(text,svc)=>{const m=$('#message'),s=$('#service');if(text)m.value=text;
 if(svc){const o=[...s.options].find(x=>x.text===svc);if(o)s.value=o.value}};
$$('[data-svc]').forEach(a=>a.addEventListener('click',()=>toForm('',a.dataset.svc)));

/* ---------- Tabs ---------- */
$$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button').forEach(x=>x.classList.toggle('on',x===b));$$('.tp').forEach(p=>p.classList.toggle('on',p.id===b.dataset.t))});

/* ---------- Generic guided wizard (configurator, finder, builder) ---------- */
function wizard(el,steps,fin){
 let i=0;const a={};
 const draw=()=>{
  if(i>=steps.length)return done();
  const s=steps[i],o=typeof s.o==='function'?s.o(a):s.o;el.innerHTML='';
  const pr=mk(el,'div','prog');mk(pr,'i').style.width=(i/steps.length*100)+'%';
  mk(el,'p','stp',`Step ${i+1} of ${steps.length}`);mk(el,'h3','q',s.q);
  let inp;
  if(o){const w=mk(el,'div','opts');o.forEach(x=>{const b=mk(w,'button','opt'+(a[s.k]===x?' sel':''),x);b.type='button';b.onclick=()=>{a[s.k]=x;i++;draw()}})}
  else{inp=mk(el,s.t==='area'?'textarea':'input');if(s.t==='email')inp.type='email';if(s.t==='tel')inp.type='tel';inp.value=a[s.k]||'';inp.placeholder=s.p||'';inp.setAttribute('aria-label',s.q)}
  const err=mk(el,'p','err');err.setAttribute('role','alert');
  const r=mk(el,'div','row');
  if(i){const b=mk(r,'button','btn ghost','Back');b.type='button';b.onclick=()=>{i--;draw()}}
  if(inp){const n=mk(r,'button','btn',i===steps.length-1?'Review':'Next');n.type='button';
   n.onclick=()=>{const v=inp.value.trim();
    if(!v&&!s.opt){err.textContent='Please complete this step.';return}
    if(v&&s.re&&!s.re.test(v)){err.textContent=s.msg||'Please check this entry.';return}
    a[s.k]=v;i++;draw()};inp.focus&&inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&s.t!=='area'){e.preventDefault();n.click()}})}
 };
 const done=()=>{
  el.innerHTML='';mk(el,'p','stp','Summary');mk(el,'h3','q',fin.title);
  const ex=fin.extra?fin.extra(a):{lines:[]};
  if(ex.node)el.appendChild(ex.node);
  const sum=[fin.title,...steps.filter(s=>a[s.k]).map(s=>`${s.l}: ${a[s.k]}`),...ex.lines,'','Sent from pineappleauto.in'].join('\n');
  mk(el,'pre','sum',sum);
  const r=mk(el,'div','row'),svc=fin.service?fin.service(a):'';
  const w=mk(r,'a','btn wa','Send via WhatsApp');w.target='_blank';w.rel='noopener';w.href=`https://wa.me/${WA}?text=${encodeURIComponent(sum)}`;
  if(fin.submit){const b=mk(r,'button','btn','Submit Inquiry');b.type='button';const st=mk(el,'p','note');
   b.onclick=async()=>{b.disabled=true;st.textContent='Sending…';
    try{const res=await fetch('https://formsubmit.co/ajax/'+MAIL,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({_subject:'Project Inquiry - Pineapple Automation',name:a.name,email:a.email,phone:a.phone,service:a.svc,message:sum})});
     const j=await res.json();if(!res.ok||j.success==='false')throw 0;st.textContent='Inquiry sent. We will contact you shortly.'}
    catch(e){b.disabled=false;st.textContent='Could not send automatically. Please use WhatsApp or email '+MAIL+'.'}}}
  else{const b=mk(r,'a','btn','Use in Inquiry Form');b.href='#contact';b.onclick=()=>toForm(sum,svc)}
  const rs=mk(r,'button','btn ghost','Start Over');rs.type='button';rs.onclick=()=>{for(const k in a)delete a[k];i=0;draw()};
 };
 draw();
}

/* ---------- Feature 1: Configurator ---------- */
const MACH={'Automotive':['Assembly machine','Testing & inspection machine','Welding / joining machine','Material handling system'],'Electrical & Electronics':['Assembly machine','Testing & inspection machine','Dispensing / marking machine','Material handling system'],'Packaging':['Feeding & handling system','Packing / labelling machine','Testing & inspection machine'],'General Manufacturing':['Assembly machine','Machining SPM','Testing & inspection machine','Material handling system'],'Heavy Engineering':['Welding / joining machine','Machining SPM','Material handling system'],'Other':['Assembly machine','Machining SPM','Testing & inspection machine','Material handling system']};
const OPS={'Assembly machine':['Press-fit / insertion','Fastening / screwing','Pick and place','Riveting / clinching'],'Testing & inspection machine':['Dimensional gauging','Leak / functional test','Vision inspection','Marking / traceability'],'Welding / joining machine':['Spot / seam welding','Clamping and positioning','Joining / bonding'],'Machining SPM':['Drilling / tapping','Milling / cutting','Boring / reaming','Deburring'],'Material handling system':['Feeding / sorting','Transfer / conveying','Loading / unloading','Stacking'],'Dispensing / marking machine':['Dispensing','Laser / dot marking','Labelling'],'Feeding & handling system':['Feeding / sorting','Transfer / conveying','Stacking'],'Packing / labelling machine':['Packing','Labelling','Sealing']};
wizard($('#w-conf'),[
 {k:'ind',l:'Industry',q:'Which industry is the machine for?',o:Object.keys(MACH)},
 {k:'mt',l:'Machine type',q:'What type of machine do you need?',o:a=>MACH[a.ind]},
 {k:'op',l:'Operation',q:'Which operation should it perform?',o:a=>[...(OPS[a.mt]||['Assembly','Inspection','Handling','Machining']),'Other (describe below)']},
 {k:'pr',l:'Production requirement',q:'What is the production requirement?',o:['Prototype / single unit','Low-volume batches','Medium volume','High-volume continuous','Not sure yet']},
 {k:'au',l:'Automation level',q:'What level of automation do you want?',o:['Manual-assisted','Semi-automatic','Fully automatic','Open to advice']},
 {k:'sp',l:'Special requirements',q:'Any special requirements? (part details, safety, data logging, space limits)',t:'area',opt:true,p:'Optional'}
],{title:'Machine Requirement Summary',service:a=>/Machining|Welding/.test(a.mt||'')?'SPM Manufacturing':'Machine Development'});

/* ---------- Feature 3: Solution Finder ---------- */
const SV={spm:'SPM Manufacturing',auto:'Industrial Automation',cad:'CAD Engineering',fix:'Fixture Design',mach:'Custom Machine Development',cons:'Engineering Consultancy'};
const MAP={
 'Machining / metal cutting':['spm','fix'],'Welding / fabrication':['fix','spm'],'Assembly':['auto','spm'],'Inspection / testing':['auto','fix'],'Material handling / packaging':['auto','mach'],'Other':['cons'],
 'Low output / slow cycle':['auto','spm'],'Inconsistent quality':['fix','auto'],'Heavy manual effort':['auto','spm'],'Safety or ergonomics':['cons','auto'],'No suitable machine exists':['mach','spm'],
 'Manual assistance':['fix','cad'],'Semi-automation':['spm','auto'],'Full automation':['auto','mach'],
 'Low volume / prototypes':['fix','cad'],'Medium volume':['spm','fix'],'High volume':['auto','spm'],'Not sure yet':['cons'],
 'Higher productivity':['auto','spm'],'Better consistency':['fix','auto'],'Lower manual dependency':['auto'],'Safer operation':['cons'],'Reduce setup time':['fix','mach']};
const F=(k,l,q,o)=>({k,l,q,o});
wizard($('#w-find'),[
 F('p','Process','What manufacturing process do you perform?',['Machining / metal cutting','Welding / fabrication','Assembly','Inspection / testing','Material handling / packaging','Other']),
 F('pb','Problem','What production problem are you experiencing?',['Low output / slow cycle','Inconsistent quality','Heavy manual effort','Safety or ergonomics','No suitable machine exists']),
 F('lv','Level needed','Do you need manual assistance, semi-automation or full automation?',['Manual assistance','Semi-automation','Full automation']),
 F('vo','Production requirement','What is your approximate production requirement?',['Low volume / prototypes','Medium volume','High volume','Not sure yet']),
 F('ob','Main objective','What is your main improvement objective?',['Higher productivity','Better consistency','Lower manual dependency','Safer operation','Reduce setup time'])
],{title:'Your Solution Summary',service:a=>{const r=rank(a);return r.length?SV[r[0][0]].replace('Custom Machine Development','Machine Development'):''},
 extra:a=>{const r=rank(a),n=document.createElement('div'),L=['Suggested service categories:'];
  r.forEach(([s,why])=>{const d=mk(n,'div','rec');mk(d,'b','',SV[s]);mk(d,'span','','Suggested because of: '+why.join('; '));L.push('- '+SV[s])});
  mk(n,'p','note','Indicative guidance based only on your answers. It does not promise any specific performance improvement; the right solution depends on engineering evaluation.');return{node:n,lines:L}}});
function rank(a){const sc={},why={};['p','pb','lv','vo','ob'].forEach(k=>(MAP[a[k]]||[]).forEach((s,j)=>{sc[s]=(sc[s]||0)+(j?1:2);(why[s]=why[s]||[]).push(a[k])}));
 return Object.entries(sc).sort((x,y)=>y[1]-x[1]).slice(0,3).map(([s])=>[s,why[s]])}

/* ---------- Feature 2: Estimator ---------- */
/* Set PRICING to real figures to show a numeric range. Leave null to show complexity only. Example:
   {currency:'INR',base:{1:0,2:0,3:0,4:0},perOperation:0,automation:{0:0,1:0,3:0},perComponent:0,range:0.25} */
const PRICING=null;
$('#est').addEventListener('submit',e=>{e.preventDefault();
 const v=id=>+$(id).value,sp=$$('#est [name=sp]:checked').length,ops=Math.max(1,Math.min(50,v('#e3')||1));
 const s=v('#e1')+v('#e2')+Math.ceil(Math.min(ops,12)/2)+v('#e4')+sp,max=4+3+6+2+6;
 const lvl=s<6?'Low':s<10?'Moderate':s<14?'High':'Very high';
 const o=$('#est-out');o.innerHTML='';const bx=mk(o,'div','');bx.style.marginTop='24px';
 mk(bx,'h3','','Indicative complexity: '+lvl);const m=mk(bx,'div','meter');mk(m,'i').style.width=Math.round(s/max*100)+'%';
 mk(bx,'p','note','Based on category, automation level, operations, capacity and special components.');
 if(PRICING){const p=PRICING,est=(p.base[v('#e1')]||0)+ops*p.perOperation+(p.automation[v('#e2')]||0)+sp*p.perComponent,f=n=>Math.round(n).toLocaleString('en-IN');
  mk(bx,'p','','Preliminary range: '+p.currency+' '+f(est*(1-p.range))+' to '+f(est*(1+p.range)))}
 mk(bx,'p','note','Disclaimer: this is not a quotation. Final pricing depends on engineering evaluation, specifications and component selection.');
 const sum=`Preliminary estimate request\nCategory: ${$('#e1').selectedOptions[0].text}\nAutomation: ${$('#e2').selectedOptions[0].text}\nOperations: ${ops}\nCapacity: ${$('#e4').selectedOptions[0].text}\nSpecial components: ${$$('#est [name=sp]:checked').map(c=>c.parentNode.textContent.trim()).join(', ')||'None'}\nNotes: ${$('#e5').value||'-'}\nIndicative complexity: ${lvl}`;
 const r=mk(bx,'div','row');const q=mk(r,'a','btn','Request a Quotation');q.href='#contact';q.onclick=()=>toForm(sum,'');
 const w=mk(r,'a','btn wa','WhatsApp');w.target='_blank';w.rel='noopener';w.href=`https://wa.me/${WA}?text=${encodeURIComponent(sum)}`});

/* ---------- Feature 5: Inquiry Builder ---------- */
wizard($('#w-build'),[
 {k:'svc',l:'Service',q:'Which service do you need?',o:['SPM Manufacturing','Industrial Automation','CAD Engineering','Fixture Design','Machine Development','Engineering Consultancy']},
 {k:'req',l:'Requirement',q:'Describe your engineering requirement.',t:'area',p:'What should be built, designed or improved?'},
 {k:'tech',l:'Production & technical details',q:'Production and technical details',t:'area',p:'Part, material, cycle time, volumes, power, etc.'},
 {k:'con',l:'Constraints',q:'Any project constraints? (budget range, timeline, space, standards)',t:'area',opt:true,p:'Optional'},
 {k:'name',l:'Name',q:'Your name',p:'Full name',re:/^[A-Za-zÀ-ÿ .'-]{2,50}$/,msg:'Enter a valid name.'},
 {k:'email',l:'Email',q:'Your email address',t:'email',p:'name@company.com',re:/^[^@\s]+@[^@\s]+\.[^@\s]+$/,msg:'Enter a valid email.'},
 {k:'phone',l:'Phone',q:'Your phone number',t:'tel',p:'+91 97122 10014',re:/^\+?[0-9][0-9\s-]{7,15}$/,msg:'Enter a valid phone number.'}
],{title:'Project Inquiry Summary',submit:true});

/* ---------- Form UX ---------- */
$('#inq').addEventListener('submit',e=>{const b=$('button[type=submit]',e.target);b.disabled=true;b.textContent='Sending…'});
})();
