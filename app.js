const roles=[
{company:'Array Corporation',date:'08.2025 - Now',place:'Raleigh, NC',title:'Senior Product Manager',tags:['Agentic AI','Workforce automation','Product strategy'],metrics:[["20%", "increase in production ROI and employee retention"], ["+$1.2M", "annual recurring revenue"], ["$300K", "annual data ingestion savings"]],bullets:['Defined the strategy and roadmap for Array HQ, a <em>multi-agent AI platform</em>, leading delivery across AI, Software, Data, and Design teams.','Deployed AI agents across talent acquisition and workforce management workflows, increasing <em>production ROI and employee retention by 20%</em>.','Built a computer use agent to ingest and standardize data from <em>15+ scheduling and POS systems</em>.','Led <em>IoT productivity tracking</em> for warehouse, restaurant, and car rental operations serving enterprises including Foxconn, McDonald’s, and Avis.','Developed <em>dynamic employee rewards</em> with payroll integration to enable reward payments.']},
{company:'Futronics',date:'12.2024 - 07.2025',place:'Los Angeles, CA',title:'Senior Product Manager',tags:['Healthcare robotics','AI scheduling','IoT'],metrics:[["20+", "demos"], ["2", "pilot sites"], ["1", "autonomous wheelchair developed"]],bullets:['Defined the product roadmap and led backlog prioritization, sprint execution, and feedback loops across Robotics, IoT, AI, Software, and Design teams.','Piloted an <em>AI-powered robotics scheduling system</em> at two hospital and elderly care centers.','Led development of an <em>autonomous wheelchair</em> with real-time navigation, obstacle avoidance, and patient safety features.']},
{company:'Amazon Web Services',date:'05.2023 - 08.2023',place:'Seattle, WA',title:'Senior Product Manager · MBA Intern',tags:['Cloud SaaS','Customer discovery','Product analytics'],metrics:[["20%", "projected improvement in customer retention"], ["$85M", "projected annual value"], ["$24M", "potential reporting operations savings"]],bullets:['Spearheaded an <em>AI reporting dashboard</em> for AWS Managed Services to communicate service value and impact, with a projected 20% improvement in customer retention.','Segmented customers through <em>80+ user interviews</em> and developed a targeted go-to-market strategy with a projected 10% expansion in market reach.','Used analytics to refine experience and performance, <em>improving conversion funnels by 25%</em> and identifying potential reporting operations savings of up to $24M.']},
{company:'Skedulo',date:'04.2022 - 07.2022',place:'Ho Chi Minh City, Vietnam',title:'Product Manager · Pre-MBA',tags:['Healthcare scheduling','Rostering','User experience'],metrics:[["35%", "sales increase after redesign"], ["+$4M", "expected annual recurring revenue growth"], ["$1M", "up to annual churn prevented"]],bullets:['Led an eight-member team on <em>AI healthcare scheduling and rostering software</em> representing 40% of company sales.','Recommended north star metrics and partnered with global product and strategy teams on a roadmap that increased expected revenue growth from $11M to $15M.','Led a user-focused interface redesign that improved engagement and <em>increased sales by 35%</em>.','Led design and development of a new rostering product, <em>preventing up to $1M in annual churn</em>.']},
{company:'B3 Networks · Product',date:'12.2018 - 05.2021',place:'Ho Chi Minh City, Vietnam',title:'Product Manager',tags:['Cloud communications','NLP','APAC go-to-market'],metrics:[["200%", "of prior product revenue"], ["25%", "retention improvement"], ["95%", "customer satisfaction"]],bullets:['Managed cross-functional delivery of the APAC unified communications roadmap, <em>growing product revenue from $1M to $2M</em>.','Led a four-member team on system reliability improvements that prevented shutdowns and <em>avoided $1.5M in monthly penalty charges</em>.','Developed Genie, an NLP chatbot, improving <em>customer satisfaction from 88% to 95%</em>.','Redesigned go-to-market and partnership strategy for ten strategic telecom partners, improving contribution margin by 5%. Launched 15+ cloud communication products generating $1M in annual revenue.']},
{company:'B3 Networks · Accounts',date:'09.2016 - 12.2018',place:'Ho Chi Minh City, Vietnam',title:'Account Manager',tags:['Customer relationships','Sales enablement','Partnerships'],metrics:[["25%", "increase in annual recurring revenue"], ["90+", "customer satisfaction maintained"], ["80%", "of partners boosted monthly sales"]],bullets:['Led five account managers serving <em>Fortune 500 clients</em>, delivering personalized solutions and managing feature requests.','Maintained CSAT above 90 while increasing <em>annual recurring revenue by 25%</em>.','Pioneered the first Partnership Success Scheme with marketing consultation and sales enablement, <em>boosting monthly sales for 80% of partners</em>.']}
];
const brands=[["https://arraycorp.com/", "https://a.storyblok.com/f/289207482902754/468x116/efad263357/logo-wordmark.svg"], ["https://www.futronicsus.com/", "https://cdn.builtin.com/cdn-cgi/image/f=auto,fit=contain,w=200,h=200,q=100/sites/www.builtin.com/files/2022-09/logo_1.jpeg"], ["https://aws.amazon.com/", "https://a0.awsstatic.com/libra-css/images/site/touch-icon-ipad-144-smile.png"], ["https://www.skedulo.com/", "https://assets.skedulo.com/assets/design/skedulo-design-system/ui/nav-logo-word.svg"], ["https://www.b3networks.com/", "https://images.squarespace-cdn.com/content/v1/605946bb59f141190828615d/f34ab602-4525-41e3-ade8-bccadf28d6e2/B3+NETWORKS.png?format=1500w"]];
roles.forEach((r,i)=>{[r.website,r.logo]=brands[Math.min(i,4)];r.brand=i>=4?"B3 Networks (formerly Hoiio)":r.company;});
const list=document.querySelector('#roles'),panel=document.querySelector('#role-detail');
list.innerHTML=roles.map((r,i)=>`<button class="role-tab" role="tab" id="tab-${i}" aria-controls="role-detail" aria-selected="${i===0}" tabindex="${i===0?0:-1}" data-index="${i}"><span><img class="role-logo" src="${r.logo}" alt=""><span class="role-company">${r.company}</span><span class="role-date">${r.date}</span></span><span class="role-indicator" aria-hidden="true">+</span></button>`).join('');
function select(i,focus=false){const r=roles[i];list.querySelectorAll('button').forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1;if(j===i&&focus)b.focus()});panel.setAttribute('aria-labelledby',`tab-${i}`);panel.innerHTML=`<div class="detail-meta"><span>${r.date}</span><span>${r.place}</span></div><h3>${r.title}</h3><a class="company company-link" href="${r.website}" target="_blank" rel="noopener noreferrer"><img class="detail-logo" src="${r.logo}" alt="${r.brand} logo"><span>${r.brand}<small>Visit company website</small></span></a><div class="tag-row">${r.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div><div class="metrics">${r.metrics.map(m=>`<div class="metric"><strong>${m[0]}</strong><span>${m[1]}</span></div>`).join('')}</div><h4>THE WORK & THE IMPACT</h4><ul>${r.bullets.map(b=>`<li>${b}</li>`).join('')}</ul>`;}
list.addEventListener('click',e=>{const b=e.target.closest('button');if(b)select(Number(b.dataset.index));});
list.addEventListener('keydown',e=>{const b=e.target.closest('button');if(!b)return;let i=Number(b.dataset.index);if(['ArrowDown','ArrowRight'].includes(e.key))i=(i+1)%roles.length;else if(['ArrowUp','ArrowLeft'].includes(e.key))i=(i+roles.length-1)%roles.length;else if(e.key==='Home')i=0;else if(e.key==='End')i=roles.length-1;else return;e.preventDefault();select(i,true)});select(0);

const wave = document.querySelector('.hero-wave');
if (wave) {
  const context = wave.getContext('2d');
  const banner = wave.closest('.intro');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0;
  let height = 0;
  let frame = 0;
  let pointer = 0;
  let offset = 0;
  let visible = true;

  function paintWave(time = 0) {
    context.clearRect(0, 0, width, height);
    offset += (pointer - offset) * 0.065;
    const phase = reducedMotion.matches ? 0 : time / 2200;
    const columns = Math.max(20, Math.round(width / 10));
    const rows = 19;

    for (let row = 0; row < rows; row++) {
      const depth = row / (rows - 1);
      const shade = Math.sin(Math.PI * depth);
      for (let column = 0; column <= columns; column++) {
        const progress = column / columns;
        const fade = (1 - progress) ** 1.4;
        const ripple = Math.sin(progress * 8.5 - depth * 3.3 + phase);
        const x = progress * width + (depth - .5) * 25 * (1 - progress);
        const y = height * (.77 - progress * .34 + (depth - .5) * .69
          + .19 * ripple) + offset * 10 * progress;
        const radius = (.85 + 1.65 * fade) * (.65 + .35 * shade);
        context.fillStyle = `rgba(18, 84, 137, ${fade * (.20 + shade * .52)})`;
        context.beginPath();
        context.arc(x, y, radius, 0, Math.PI * 2);
        context.fill();
      }
    }
  }

  function animateWave(time) {
    paintWave(time);
    frame = requestAnimationFrame(animateWave);
  }

  function updateMotion() {
    cancelAnimationFrame(frame);
    if (visible && !reducedMotion.matches) frame = requestAnimationFrame(animateWave);
    else {
      offset = 0;
      paintWave();
    }
  }

  new ResizeObserver(() => {
    const bounds = wave.getBoundingClientRect();
    const scale = Math.min(devicePixelRatio, 2);
    width = bounds.width;
    height = bounds.height;
    wave.width = Math.round(width * scale);
    wave.height = Math.round(height * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
    paintWave();
  }).observe(wave);

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updateMotion();
  }).observe(banner);

  banner.addEventListener('pointermove', event => {
    if (reducedMotion.matches || event.pointerType === 'touch') return;
    const bounds = banner.getBoundingClientRect();
    pointer = (event.clientY - bounds.top) / bounds.height * 2 - 1;
  });
  banner.addEventListener('pointerleave', () => { pointer = 0; });
  reducedMotion.addEventListener('change', updateMotion);
}
