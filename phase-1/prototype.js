const main = document.getElementById('main');
const menu = document.getElementById('menu-toggle');
const nav = document.getElementById('navigation');
const services = [
  {slug:'ai-automation', title:'AI & Automation', short:'Put knowledge to work and reduce repetitive tasks.', problem:'Teams spend time searching documents and repeating routine work.', items:['AI knowledge assistants','Workflow automation','AI integration and consulting'], action:'Discuss an AI project'},
  {slug:'software-engineering', title:'Software Engineering', short:'Build reliable websites, applications and business systems.', problem:'Disconnected tools make daily operations harder to manage.', items:['Web and mobile applications','Custom business systems','APIs, integrations and maintenance'], action:'Discuss a software project'},
  {slug:'digital-growth', title:'Digital Growth', short:'Improve discoverability and turn digital traffic into opportunities.', problem:'A business needs a clearer path from online discovery to customer inquiries.', items:['Search engine optimization','Paid search and social media','Content and performance analysis'], action:'Request a digital audit'}
];
const topics = ['AI fundamentals and automation','Software development','Digital marketing'];
const arrow = '<span aria-hidden="true">↗</span>';
function btn(label, href, style='dark') { return '<a class="button button-'+style+'" href="'+href+'">'+label+' '+arrow+'</a>'; }
function serviceCards() {
  return '<div class="card-grid">'+services.map((s,i)=>'<article class="card"><div class="card-index">0'+(i+1)+' / SOLUTIONS</div><h3>'+s.title+'</h3><p>'+s.short+'</p><a class="text-link" href="#/solutions/'+s.slug+'">Explore service</a></article>').join('')+
    '<article class="card"><div class="card-index">04 / LEARNING</div><h3>Academy</h3><p>Develop practical skills in AI, software and digital marketing.</p><a class="text-link" href="#/academy">Explore learning</a></article></div>';
}
function art() {
  const paths=Array.from({length:15},(_,i)=>'<path d="M '+(-170+i*15)+' 470 C '+(10+i*12)+' '+(80-i*8)+', '+(320+i*14)+' '+(510-i*10)+', 650 '+(50+i*14)+'"/>').join('');
  return '<div class="hero-art" aria-label="LISAVON monogram artwork"><svg viewBox="0 0 500 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none" stroke="#526d91" stroke-width="1">'+paths+'</svg><img class="art-mark" src="assets/monogram-light.png" alt=""><div class="art-caption"><span>LISAVON</span><span>Intelligence in Motion</span></div></div>';
}
function invitation() {
  return '<section class="section"><div class="wrap"><div class="invitation"><div><h2>Have a project in mind?</h2><p>Tell us about the challenge you want to solve.</p></div>'+btn('Start a Project','#/contact','outline')+'</div></div></section>';
}
function heading(kicker,title,copy) {
  return '<div class="wrap"><div class="page-head"><p class="eyebrow">'+kicker+'</p><h1>'+title+'</h1><p class="lead">'+copy+'</p></div></div>';
}
function home() {
  return '<section class="wrap hero"><div><p class="eyebrow">AI &amp; Digital Engineering</p><h1>Intelligence built for business.</h1><p class="lead">LISAVON builds intelligent software, automates workflows and helps businesses grow digitally in Uganda and worldwide.</p><div class="actions">'+btn('Start a Project','#/contact')+btn('Explore Solutions','#/solutions','outline')+'</div></div>'+art()+'</section>'+
  '<section class="section section-rule"><div class="wrap"><div class="section-heading"><div><p class="eyebrow">What we do</p><h2>Capabilities</h2></div><p class="section-intro">From first idea to practical implementation.</p></div>'+serviceCards()+'</div></section>'+
  '<section class="section section-rule"><div class="wrap"><div class="section-heading"><div><p class="eyebrow">Selected concepts</p><h2>Solutions in practice.</h2></div>'+btn('Explore Work','#/work','outline')+'</div><div class="two-col">'+
  '<article class="card"><span class="tag">Concept demo</span><h3>AI Knowledge Assistant</h3><p>Explore how a team could find answers in approved documents.</p><a class="text-link" href="#/work/knowledge-assistant">View concept</a></article>'+
  '<article class="card"><span class="tag">Concept demo</span><h3>Inventory System</h3><p>See a proposed workspace for tracking stock and sales.</p><a class="text-link" href="#/work/inventory-system">View concept</a></article></div></div></section>'+
  '<section class="section section-rule"><div class="wrap"><div class="section-heading"><div><p class="eyebrow">Our approach</p><h2>From discovery to delivery.</h2></div></div><div class="process">'+['Discover','Plan','Build','Launch','Improve'].map((s,i)=>'<div class="step"><strong>0'+(i+1)+' / '+s+'</strong><span>'+['Understand the challenge','Define scope and outcomes','Develop and test','Release with support','Review and refine'][i]+'</span></div>').join('')+'</div></div></section>'+
  '<section class="section section-rule"><div class="wrap"><div class="section-heading"><div><p class="eyebrow">Learning</p><h2>LISAVON Academy</h2><p class="section-intro">Explore practical training in AI, software and digital marketing.</p></div>'+btn('Explore Academy','#/academy','outline')+'</div></div></section>'+invitation();
}
function solutionDetail(s) {
  return heading('Solutions',s.title,s.short)+'<div class="wrap page-body"><div class="two-col"><div class="prose"><h2>The challenge</h2><p>'+s.problem+'</p></div><div class="card"><h3>What we can deliver</h3><ul>'+s.items.map(x=>'<li>'+x+'</li>').join('')+'</ul>'+btn(s.action,'#/contact?service='+s.slug)+'</div></div></div>'+invitation();
}
function work() {
  return heading('Portfolio','Work &amp; demonstrations','Explore how LISAVON approaches business challenges. Demonstration concepts are clearly labeled.')+
  '<div class="wrap page-body work-grid">'+[
    ['knowledge-assistant','AI Knowledge Assistant','A proposed assistant for searching approved company documents.'],
    ['inventory-system','Inventory System','A proposed business dashboard for tracking stock and sales.']
  ].map((p,i)=>'<article class="card work-card"><div class="work-art"><svg viewBox="0 0 400 180" aria-hidden="true"><rect x="74" y="24" width="252" height="132" rx="7" fill="#f5f2ea" stroke="#526d91"/><path d="M74 48 H326 M93 70 H'+(i?'200':'245')+' M93 89 H285 M93 108 H235" stroke="#526d91" stroke-width="4" fill="none"/><circle cx="90" cy="36" r="3" fill="#526d91"/></svg></div><div class="work-copy"><span class="tag">Concept demo</span><h3>'+p[1]+'</h3><p>'+p[2]+'</p><a class="text-link" href="#/work/'+p[0]+'">View concept</a></div></article>').join('')+'</div>';
}
function workDetail(slug) {
  const map={'knowledge-assistant':['AI Knowledge Assistant','Explore approved documents through a conversational interface.','ai-automation'],'inventory-system':['Inventory System','Track stock movements and review sales in one business workspace.','software-engineering']};
  const p=map[slug]; if(!p)return notFound();
  return heading('Concept demo',p[0],p[1])+'<div class="wrap page-body prose"><h2>Proposed approach</h2><p>This is an illustrative concept for the website prototype. Scope, implementation and results would be confirmed with a client.</p>'+btn('Discuss a similar project','#/contact?service='+p[2])+'</div>';
}
function academy() {
  return heading('Learning','LISAVON Academy','Explore practical learning tracks for individuals and teams. Register interest in a topic.')+
  '<div class="wrap page-body"><div class="card-grid">'+topics.map((t,i)=>'<article class="card"><div class="card-index">0'+(i+1)+' / TRACK</div><h3>'+t+'</h3><p>Workshop and course details will be confirmed.</p><a class="text-link" href="#/academy?topic='+i+'">Register interest</a></article>').join('')+'</div><div class="section"><form class="form-card prose" id="interest-form"><h2>Register interest</h2><p class="notice">Prototype only. No information is sent or stored.</p><div class="field"><label for="learner-name">Name</label><input id="learner-name" required maxlength="120"></div><div class="field"><label for="learner-email">Email</label><input id="learner-email" type="email" required maxlength="254"></div><div class="field"><label for="topic">Topic</label><select id="topic" required><option value="">Select a topic</option>'+topics.map((t,i)=>'<option value="'+i+'">'+t+'</option>').join('')+'</select></div><button class="button button-dark">Register interest</button><p id="form-status" role="status"></p></form></div></div>';
}
function contact() {
  return heading('Contact','Start a Project','Tell us about your goals, current challenges and the kind of support you need.')+
  '<div class="wrap page-body form-layout"><form id="inquiry-form" class="form-card"><p class="notice">Prototype only. This form does not send or store information.</p>'+
  '<div class="field"><label for="name">Name</label><input id="name" required maxlength="120" autocomplete="name"></div>'+
  '<div class="field"><label for="email">Email</label><input id="email" type="email" required maxlength="254" autocomplete="email"></div>'+
  '<div class="field"><label for="company">Company <span class="hint">(optional)</span></label><input id="company" maxlength="160" autocomplete="organization"></div>'+
  '<div class="field"><label for="service">Service</label><select id="service" required><option value="">Select a service</option>'+services.map(s=>'<option value="'+s.slug+'">'+s.title+'</option>').join('')+'<option value="other">Other</option></select></div>'+
  '<div class="field"><label for="description">Project description</label><textarea id="description" required minlength="20" maxlength="5000"></textarea><p class="hint">At least 20 characters.</p></div>'+
  '<button class="button button-dark">Submit inquiry</button><p id="form-status" role="status"></p></form>'+
  '<aside class="card"><h3>What happens next?</h3><p>Our team reviews your request, clarifies the scope and discusses a suitable next step.</p><p>Contact details and response times will be confirmed before launch.</p></aside></div>';
}
function notFound(){return heading('Page unavailable','Page not found','Return to the home page to explore LISAVON.')+'<div class="wrap page-body">'+btn('Go home','#/')+'</div>';}
function render(focus) {
  const raw=location.hash.slice(1)||'/'; if(raw==='main')return;
  const [path,query='']=raw.split('?'); const params=new URLSearchParams(query);
  let html;
  if(path==='/') html=home();
  else if(path==='/solutions') html=heading('Capabilities','Our Solutions','Explore AI, software engineering and digital growth services.')+'<div class="wrap page-body">'+serviceCards()+'</div>'+invitation();
  else if(path.startsWith('/solutions/')) {const s=services.find(s=>s.slug===path.split('/')[2]);html=s?solutionDetail(s):notFound();}
  else if(path==='/work')html=work();
  else if(path.startsWith('/work/'))html=workDetail(path.split('/')[2]);
  else if(path==='/academy')html=academy();
  else if(path==='/contact')html=contact();
  else if(path==='/about')html=heading('Company','About LISAVON','AI and digital engineering with a focus on practical business outcomes.')+'<div class="wrap page-body prose"><h2>Our direction</h2><p>LISAVON aims to build intelligent digital products and empower businesses and learners from Uganda and worldwide.</p><h2>Our approach</h2><p>We start with the challenge, agree on the scope and build toward a clear outcome.</p></div>'+invitation();
  else if(path==='/privacy')html=heading('Information','Privacy','Privacy notice preview.')+'<div class="wrap page-body prose"><p>This prototype does not send or store form data. The production notice will explain the actual collection, use, retention and contact process after review.</p></div>';
  else html=notFound();
  main.innerHTML=html;
  const s=document.getElementById('service'); if(s&&services.some(x=>x.slug===params.get('service')))s.value=params.get('service');
  const t=document.getElementById('topic'); if(t&&topics[Number(params.get('topic'))]&&params.has('topic'))t.value=params.get('topic');
  const form=main.querySelector('form'); if(form)form.addEventListener('submit',e=>{e.preventDefault();document.getElementById('form-status').textContent='Prototype confirmation shown. No information was sent or stored.';});
  nav.querySelectorAll('a').forEach(a=>{const link=a.getAttribute('href').slice(1);if(link!=='/'&&path.startsWith(link))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  closeMenu();
  if(focus){window.scrollTo(0,0);main.focus();if(path==='/academy'&&params.has('topic')&&t){t.focus();t.scrollIntoView({block:'center'});}}
}
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
window.addEventListener('hashchange',()=>render(true));
render(false);
