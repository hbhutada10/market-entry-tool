// GlobalEntry Pro - International Market Entry Assessment Tool
// Built by Harsh Sanjay Bhutada | M.A. Global Management, Hof University

const countries = [
  {name:"Germany",region:"europe",politicalStability:85,easeOfBusiness:82,tradeBarriers:20,culturalDistance:15,laborCosts:78,marketSize:88,infrastructure:90,corruption:87,gdpGrowth:45,fdi:75},
  {name:"USA",region:"americas",politicalStability:72,easeOfBusiness:90,tradeBarriers:25,culturalDistance:30,laborCosts:85,marketSize:98,infrastructure:92,corruption:78,gdpGrowth:55,fdi:95},
  {name:"China",region:"asia",politicalStability:60,easeOfBusiness:55,tradeBarriers:65,culturalDistance:80,laborCosts:40,marketSize:95,infrastructure:80,corruption:45,gdpGrowth:70,fdi:70},
  {name:"India",region:"asia",politicalStability:55,easeOfBusiness:50,tradeBarriers:50,culturalDistance:70,laborCosts:20,marketSize:85,infrastructure:45,corruption:40,gdpGrowth:82,fdi:68},
  {name:"Vietnam",region:"asia",politicalStability:62,easeOfBusiness:48,tradeBarriers:40,culturalDistance:75,laborCosts:18,marketSize:45,infrastructure:42,corruption:38,gdpGrowth:78,fdi:72},
  {name:"Poland",region:"europe",politicalStability:68,easeOfBusiness:72,tradeBarriers:15,culturalDistance:25,laborCosts:38,marketSize:42,infrastructure:68,corruption:62,gdpGrowth:52,fdi:60},
  {name:"Mexico",region:"americas",politicalStability:45,easeOfBusiness:58,tradeBarriers:30,culturalDistance:55,laborCosts:25,marketSize:60,infrastructure:55,corruption:35,gdpGrowth:48,fdi:65},
  {name:"Brazil",region:"americas",politicalStability:48,easeOfBusiness:45,tradeBarriers:55,culturalDistance:50,laborCosts:30,marketSize:72,infrastructure:48,corruption:38,gdpGrowth:42,fdi:55},
  {name:"Turkey",region:"mena",politicalStability:38,easeOfBusiness:52,tradeBarriers:40,culturalDistance:60,laborCosts:28,marketSize:55,infrastructure:60,corruption:42,gdpGrowth:50,fdi:48},
  {name:"UAE",region:"mena",politicalStability:82,easeOfBusiness:88,tradeBarriers:18,culturalDistance:65,laborCosts:55,marketSize:35,infrastructure:88,corruption:80,gdpGrowth:55,fdi:82},
  {name:"South Korea",region:"asia",politicalStability:70,easeOfBusiness:78,tradeBarriers:30,culturalDistance:72,laborCosts:65,marketSize:52,infrastructure:88,corruption:72,gdpGrowth:48,fdi:58},
  {name:"Japan",region:"asia",politicalStability:88,easeOfBusiness:72,tradeBarriers:35,culturalDistance:85,laborCosts:82,marketSize:70,infrastructure:95,corruption:82,gdpGrowth:30,fdi:42},
  {name:"UK",region:"europe",politicalStability:78,easeOfBusiness:85,tradeBarriers:22,culturalDistance:20,laborCosts:75,marketSize:62,infrastructure:85,corruption:82,gdpGrowth:38,fdi:78},
  {name:"Netherlands",region:"europe",politicalStability:88,easeOfBusiness:86,tradeBarriers:12,culturalDistance:18,laborCosts:72,marketSize:32,infrastructure:92,corruption:88,gdpGrowth:42,fdi:80},
  {name:"Singapore",region:"asia",politicalStability:92,easeOfBusiness:95,tradeBarriers:10,culturalDistance:55,laborCosts:70,marketSize:18,infrastructure:95,corruption:92,gdpGrowth:48,fdi:90},
  {name:"Indonesia",region:"asia",politicalStability:55,easeOfBusiness:48,tradeBarriers:45,culturalDistance:72,laborCosts:15,marketSize:65,infrastructure:40,corruption:38,gdpGrowth:68,fdi:58},
  {name:"Nigeria",region:"africa",politicalStability:30,easeOfBusiness:32,tradeBarriers:55,culturalDistance:75,laborCosts:12,marketSize:50,infrastructure:25,corruption:25,gdpGrowth:52,fdi:35},
  {name:"Morocco",region:"africa",politicalStability:58,easeOfBusiness:55,tradeBarriers:35,culturalDistance:62,laborCosts:20,marketSize:22,infrastructure:52,corruption:48,gdpGrowth:48,fdi:52},
  {name:"Czech Republic",region:"europe",politicalStability:75,easeOfBusiness:74,tradeBarriers:12,culturalDistance:22,laborCosts:35,marketSize:25,infrastructure:72,corruption:65,gdpGrowth:45,fdi:62},
  {name:"Thailand",region:"asia",politicalStability:50,easeOfBusiness:55,tradeBarriers:38,culturalDistance:70,laborCosts:22,marketSize:42,infrastructure:55,corruption:42,gdpGrowth:52,fdi:55},
  {name:"Saudi Arabia",region:"mena",politicalStability:62,easeOfBusiness:65,tradeBarriers:30,culturalDistance:80,laborCosts:45,marketSize:48,infrastructure:72,corruption:55,gdpGrowth:58,fdi:60},
  {name:"Canada",region:"americas",politicalStability:85,easeOfBusiness:88,tradeBarriers:18,culturalDistance:22,laborCosts:72,marketSize:45,infrastructure:85,corruption:85,gdpGrowth:40,fdi:72},
  {name:"Australia",region:"asia",politicalStability:88,easeOfBusiness:85,tradeBarriers:20,culturalDistance:25,laborCosts:80,marketSize:38,infrastructure:82,corruption:85,gdpGrowth:42,fdi:65},
  {name:"Romania",region:"europe",politicalStability:60,easeOfBusiness:62,tradeBarriers:12,culturalDistance:30,laborCosts:25,marketSize:22,infrastructure:55,corruption:48,gdpGrowth:50,fdi:52},
  {name:"Bangladesh",region:"asia",politicalStability:40,easeOfBusiness:35,tradeBarriers:48,culturalDistance:78,laborCosts:8,marketSize:42,infrastructure:28,corruption:28,gdpGrowth:72,fdi:42}
];

let currentTheme = localStorage.getItem('ge-theme')||'dark';
let assessRadar=null, compareRadar=null, matrixChart=null;

document.addEventListener('DOMContentLoaded', () => {
  applyTheme(currentTheme);
  setTimeout(()=>document.getElementById('loading-screen').classList.add('hidden'),700);
  initNav();
  initTheme();
  populateSelects();
  initEvents();
  renderRankings();
  renderMatrix();
});

function initTheme(){document.getElementById('theme-toggle').addEventListener('click',()=>{currentTheme=currentTheme==='dark'?'light':'dark';applyTheme(currentTheme);localStorage.setItem('ge-theme',currentTheme);});}
function applyTheme(t){document.documentElement.setAttribute('data-theme',t);document.getElementById('theme-toggle').innerHTML=t==='dark'?'\u2600\ufe0f':'\ud83c\udf19';}
function initNav(){document.querySelectorAll('.nav-btn').forEach(b=>{b.addEventListener('click',()=>{document.querySelectorAll('.nav-btn').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.querySelectorAll('.section').forEach(s=>s.classList.remove('active'));document.getElementById(b.dataset.section).classList.add('active');});});}
function populateSelects(){const opts=countries.map(c=>'<option value="'+c.name+'">'+c.name+'</option>').join('');['country-select','comp-a','comp-b','comp-c','report-country'].forEach(id=>{const el=document.getElementById(id);el.innerHTML=el.querySelector('option').outerHTML+opts;});}
function initEvents(){
  document.getElementById('assess-btn').addEventListener('click',assessMarket);
  document.getElementById('compare-btn').addEventListener('click',compareMarkets);
  document.getElementById('report-btn').addEventListener('click',generateReport);
  document.getElementById('region-rank-filter').addEventListener('change',renderRankings);
}

function getOverallScore(c){return Math.round((c.politicalStability+c.easeOfBusiness+(100-c.tradeBarriers)+(100-c.culturalDistance)+c.marketSize+c.infrastructure+c.corruption+c.gdpGrowth+c.fdi)/9);}
function getOpportunity(c){return Math.round((c.marketSize+c.gdpGrowth+c.fdi+c.easeOfBusiness)/4);}
function getRisk(c){return Math.round((c.tradeBarriers+c.culturalDistance+(100-c.politicalStability)+(100-c.corruption))/4);}

function assessMarket(){
  const name=document.getElementById('country-select').value;
  if(!name){showToast('Select a country');return;}
  const c=countries.find(x=>x.name===name);
  const overall=getOverallScore(c);
  document.getElementById('assess-results').classList.remove('hidden');
  // Score overview
  const metrics=[{label:'Overall',value:overall,color:overall>=70?'var(--success)':overall>=50?'var(--warning)':'var(--danger)'},{label:'Political',value:c.politicalStability,color:c.politicalStability>=70?'var(--success)':c.politicalStability>=50?'var(--warning)':'var(--danger)'},{label:'Business Ease',value:c.easeOfBusiness,color:c.easeOfBusiness>=70?'var(--success)':c.easeOfBusiness>=50?'var(--warning)':'var(--danger)'},{label:'Market Size',value:c.marketSize,color:c.marketSize>=60?'var(--success)':c.marketSize>=40?'var(--warning)':'var(--danger)'},{label:'Infrastructure',value:c.infrastructure,color:c.infrastructure>=70?'var(--success)':c.infrastructure>=50?'var(--warning)':'var(--danger)'},{label:'Growth',value:c.gdpGrowth,color:c.gdpGrowth>=60?'var(--success)':c.gdpGrowth>=40?'var(--warning)':'var(--danger)'}];
  document.getElementById('score-overview').innerHTML=metrics.map(m=>'<div class="score-card"><div class="score-value" style="color:'+m.color+'">'+m.value+'</div><div class="score-label">'+m.label+'</div><div class="score-bar"><div class="score-bar-fill" style="width:'+m.value+'%;background:'+m.color+'"></div></div></div>').join('');
  // Radar
  const ctx=document.getElementById('assessRadar').getContext('2d');
  if(assessRadar)assessRadar.destroy();
  assessRadar=new Chart(ctx,{type:'radar',data:{labels:['Political Stability','Ease of Business','Low Trade Barriers','Cultural Proximity','Market Size','Infrastructure','Low Corruption','GDP Growth','FDI Attraction'],datasets:[{label:c.name,data:[c.politicalStability,c.easeOfBusiness,100-c.tradeBarriers,100-c.culturalDistance,c.marketSize,c.infrastructure,c.corruption,c.gdpGrowth,c.fdi],borderColor:'#3b82f6',backgroundColor:'rgba(59,130,246,.15)',borderWidth:2,pointRadius:4,pointBackgroundColor:'#3b82f6'}]},options:{responsive:true,plugins:{legend:{labels:{color:'#94a3b8'}}},scales:{r:{ticks:{color:'#64748b',backdropColor:'transparent'},grid:{color:'rgba(51,65,85,.5)'},pointLabels:{color:'#94a3b8',font:{size:10}},max:100,min:0}}}});
  // Details
  const details=[{l:'Political Stability',v:c.politicalStability},{l:'Ease of Business',v:c.easeOfBusiness},{l:'Trade Barriers',v:c.tradeBarriers,invert:true},{l:'Cultural Distance',v:c.culturalDistance,invert:true},{l:'Labor Costs',v:c.laborCosts,invert:true},{l:'Market Size',v:c.marketSize},{l:'Infrastructure',v:c.infrastructure},{l:'Corruption Index',v:c.corruption},{l:'GDP Growth',v:c.gdpGrowth},{l:'FDI Attractiveness',v:c.fdi}];
  document.getElementById('detail-card').innerHTML='<h3>Detailed Metrics: '+c.name+'</h3>'+details.map(d=>{const score=d.invert?(100-d.v):d.v;const cls=score>=70?'good':score>=45?'moderate':'poor';return'<div class="detail-item"><span class="label">'+d.l+'</span><span class="value '+cls+'">'+d.v+'/100</span></div>';}).join('');
  // Recommendation
  const opp=getOpportunity(c);const risk=getRisk(c);
  let rec='',strategies=[];
  if(opp>=65&&risk<=40){rec=c.name+' is an IDEAL market for entry. High opportunity with manageable risk. Recommended approach: direct investment or wholly-owned subsidiary.';strategies=['Direct Investment','Wholly-Owned Subsidiary','Greenfield Entry'];}
  else if(opp>=55&&risk<=55){rec=c.name+' offers good potential with moderate risk. Consider partnership-based entry to mitigate uncertainties.';strategies=['Joint Venture','Strategic Alliance','Franchising'];}
  else if(opp>=50&&risk>55){rec=c.name+' has opportunity but elevated risk. Start with low-commitment modes and scale based on experience.';strategies=['Exporting','Licensing','Pilot Project'];}
  else{rec=c.name+' presents challenges. High risk or limited opportunity suggests caution. Consider indirect entry or monitoring.';strategies=['Indirect Exporting','Agent/Distributor','Wait & Monitor'];}
  document.getElementById('entry-recommendation').innerHTML='<h3>Entry Recommendation</h3><p>'+rec+'</p><p><strong>Opportunity Score:</strong> '+opp+'/100 | <strong>Risk Score:</strong> '+risk+'/100</p><div class="strategy-tags">'+strategies.map(s=>'<span class="tag">'+s+'</span>').join('')+'</div>';
}

function compareMarkets(){
  const names=[document.getElementById('comp-a').value,document.getElementById('comp-b').value,document.getElementById('comp-c').value].filter(Boolean);
  if(names.length<2){showToast('Select at least 2 markets');return;}
  const selected=names.map(n=>countries.find(c=>c.name===n));
  document.getElementById('compare-results').classList.remove('hidden');
  const ctx=document.getElementById('compareRadar').getContext('2d');
  if(compareRadar)compareRadar.destroy();
  const colors=['#3b82f6','#8b5cf6','#06b6d4'];
  compareRadar=new Chart(ctx,{type:'radar',data:{labels:['Political','Business Ease','Low Barriers','Cultural Fit','Market Size','Infrastructure','Transparency','Growth','FDI'],datasets:selected.map((c,i)=>({label:c.name,data:[c.politicalStability,c.easeOfBusiness,100-c.tradeBarriers,100-c.culturalDistance,c.marketSize,c.infrastructure,c.corruption,c.gdpGrowth,c.fdi],borderColor:colors[i],backgroundColor:colors[i]+'20',borderWidth:2,pointRadius:4,pointBackgroundColor:colors[i]}))},options:{responsive:true,plugins:{legend:{labels:{color:'#94a3b8'}}},scales:{r:{ticks:{color:'#64748b',backdropColor:'transparent'},grid:{color:'rgba(51,65,85,.5)'},pointLabels:{color:'#94a3b8',font:{size:10}},max:100,min:0}}}});
  const metrics=['politicalStability','easeOfBusiness','tradeBarriers','culturalDistance','laborCosts','marketSize','infrastructure','corruption','gdpGrowth','fdi'];
  const labels=['Political Stability','Ease of Business','Trade Barriers','Cultural Distance','Labor Costs','Market Size','Infrastructure','Corruption Control','GDP Growth','FDI Attraction'];
  let rows=metrics.map((m,i)=>{const vals=selected.map(c=>c[m]);const best=m==='tradeBarriers'||m==='culturalDistance'||m==='laborCosts'?Math.min(...vals):Math.max(...vals);return'<tr><td>'+labels[i]+'</td>'+selected.map(c=>'<td class="'+(c[m]===best?'winner':'')+'">'+c[m]+'</td>').join('')+'</tr>';}).join('');
  rows+='<tr style="font-weight:700;border-top:2px solid var(--border)"><td>Overall Score</td>'+selected.map(c=>{const s=getOverallScore(c);return'<td>'+s+'/100</td>';}).join('')+'</tr>';
  document.getElementById('compare-table').innerHTML='<table><thead><tr><th>Metric</th>'+selected.map(c=>'<th>'+c.name+'</th>').join('')+'</tr></thead><tbody>'+rows+'</tbody></table>';
}

function renderMatrix(){
  const ctx=document.getElementById('matrixChart').getContext('2d');
  if(matrixChart)matrixChart.destroy();
  const data=countries.map(c=>({x:getRisk(c),y:getOpportunity(c),label:c.name}));
  matrixChart=new Chart(ctx,{type:'scatter',data:{datasets:[{data:data.map(d=>({x:d.x,y:d.y})),backgroundColor:data.map(d=>d.y>=55&&d.x<=45?'rgba(34,197,94,.7)':d.y>=55?'rgba(234,179,8,.7)':d.x>50?'rgba(239,68,68,.7)':'rgba(148,163,184,.5)'),pointRadius:8,pointHoverRadius:11}]},options:{responsive:true,maintainAspectRatio:true,plugins:{legend:{display:false},tooltip:{callbacks:{label:function(ctx){return data[ctx.dataIndex].label+' (Risk:'+data[ctx.dataIndex].x+', Opp:'+data[ctx.dataIndex].y+')';}}}},scales:{x:{title:{display:true,text:'Risk Score \u2192',color:'#94a3b8'},ticks:{color:'#64748b'},grid:{color:'rgba(51,65,85,.3)'},min:0,max:100},y:{title:{display:true,text:'Opportunity Score \u2192',color:'#94a3b8'},ticks:{color:'#64748b'},grid:{color:'rgba(51,65,85,.3)'},min:0,max:100}}}});
}

function renderRankings(){
  const region=document.getElementById('region-rank-filter').value;
  let filtered=region==='all'?[...countries]:countries.filter(c=>c.region===region);
  filtered.sort((a,b)=>getOverallScore(b)-getOverallScore(a));
  const rows=filtered.map((c,i)=>{const s=getOverallScore(c);const cls=s>=70?'high':s>=50?'mid':'low';return'<tr><td><span class="rank-badge">'+(i+1)+'</span></td><td><strong>'+c.name+'</strong></td><td>'+capitalize(c.region)+'</td><td><span class="score-pill '+cls+'">'+s+'</span></td><td>'+getOpportunity(c)+'</td><td>'+getRisk(c)+'</td><td>'+c.marketSize+'</td><td>'+c.gdpGrowth+'</td></tr>';}).join('');
  document.getElementById('rank-table').innerHTML='<table><thead><tr><th>#</th><th>Country</th><th>Region</th><th>Score</th><th>Opportunity</th><th>Risk</th><th>Market Size</th><th>Growth</th></tr></thead><tbody>'+rows+'</tbody></table>';
}

function generateReport(){
  const name=document.getElementById('report-country').value;
  if(!name){showToast('Select a country');return;}
  const c=countries.find(x=>x.name===name);
  const overall=getOverallScore(c);const opp=getOpportunity(c);const risk=getRisk(c);
  const date=new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
  let html='<h3>Market Entry Assessment Report: '+c.name+'</h3><p><strong>Date:</strong> '+date+' | <strong>Region:</strong> '+capitalize(c.region)+'</p>';
  html+='<h4>Executive Summary</h4><p>'+c.name+' scores '+overall+'/100 overall market attractiveness. Opportunity score: '+opp+'/100. Risk score: '+risk+'/100. The market is categorized as '+(opp>=55&&risk<=45?'HIGH OPPORTUNITY / LOW RISK (Ideal)':opp>=55?'HIGH OPPORTUNITY / ELEVATED RISK':risk>50?'ELEVATED RISK / LIMITED OPPORTUNITY':'LOW RISK / MODERATE OPPORTUNITY')+'.</p>';
  html+='<h4>Key Strengths</h4><ul>';
  if(c.politicalStability>=70) html+='<li>Strong political stability ('+c.politicalStability+'/100) provides predictable operating environment</li>';
  if(c.easeOfBusiness>=70) html+='<li>High ease of doing business ('+c.easeOfBusiness+'/100) reduces administrative barriers</li>';
  if(c.marketSize>=60) html+='<li>Large market size ('+c.marketSize+'/100) offers significant revenue potential</li>';
  if(c.gdpGrowth>=60) html+='<li>Strong GDP growth ('+c.gdpGrowth+'/100) signals expanding demand</li>';
  if(c.infrastructure>=70) html+='<li>Advanced infrastructure ('+c.infrastructure+'/100) supports operations</li>';
  if(c.laborCosts<=30) html+='<li>Competitive labor costs ('+c.laborCosts+'/100) enable cost-efficient operations</li>';
  html+='</ul>';
  html+='<h4>Key Risks</h4><ul>';
  if(c.politicalStability<50) html+='<li>Political instability ('+c.politicalStability+'/100) creates uncertainty</li>';
  if(c.tradeBarriers>=50) html+='<li>High trade barriers ('+c.tradeBarriers+'/100) may limit market access</li>';
  if(c.culturalDistance>=65) html+='<li>Significant cultural distance ('+c.culturalDistance+'/100) requires adaptation</li>';
  if(c.corruption<50) html+='<li>Corruption concerns ('+c.corruption+'/100) increase compliance costs</li>';
  if(c.infrastructure<50) html+='<li>Infrastructure gaps ('+c.infrastructure+'/100) may limit operations</li>';
  html+='</ul>';
  html+='<h4>Recommended Entry Strategy</h4><ul>';
  if(opp>=65&&risk<=40){html+='<li>Direct Investment / Wholly-Owned Subsidiary</li><li>Greenfield or acquisition approach</li>';}
  else if(opp>=50&&risk<=55){html+='<li>Joint Venture with local partner</li><li>Strategic alliance to share risk</li>';}
  else{html+='<li>Start with exporting or licensing</li><li>Consider agent/distributor model</li>';}
  html+='</ul>';
  html+='<div class="report-actions"><button class="btn-primary" onclick="exportPDF()">Export PDF</button><button class="btn-secondary" onclick="document.getElementById(\'report-output\').classList.add(\'hidden\')">Close</button></div>';
  document.getElementById('report-output').innerHTML=html;
  document.getElementById('report-output').classList.remove('hidden');
}
function exportPDF(){if(typeof html2pdf!=='undefined'){html2pdf().set({margin:10,filename:'Market_Entry_Report.pdf',html2canvas:{scale:2},jsPDF:{unit:'mm',format:'a4'}}).from(document.getElementById('report-output')).save();showToast('PDF exported');}}
function capitalize(s){return s.charAt(0).toUpperCase()+s.slice(1).replace(/-/g,' ');}
function showToast(msg){const c=document.getElementById('toast-container');const t=document.createElement('div');t.className='toast';t.textContent=msg;c.appendChild(t);setTimeout(()=>t.remove(),3500);}