const roles=[
{company:'Array Corporation',date:'08.2025 - Now',place:'Raleigh, NC',title:'Senior Product Manager',tags:['Agentic AI','Workforce automation','Product strategy'],metrics:[["20%", "improvement in workforce productivity"], ["$1.2M", "annual recurring revenue within a year"], ["$300K", "annual operational savings"]],bullets:["<strong>Product Vision:</strong> Defined the strategy and roadmap for Array HQ, a <em>multi-agent AI platform</em>, leading AI, Software, Data, and Design teams to scale to additional <em>25 locations, 5,000 WAUs, and $1.2M ARR</em> within a year.","<strong>Operations Automation:</strong> Deployed AI agents across talent acquisition and workforce management workflows, improving <em>workforce productivity by 20% and reducing manual reporting time by 80%</em>. Agents achieved a 96% verified task success rate while enforcing strict data accuracy, security and transaction integrity.","<strong>Productivity Intelligence:</strong> Led IoT productivity tracking for warehouse, restaurant, and car rental operations serving enterprises including Foxconn, McDonald’s, Avis, etc. tracking throughput, quality, and workforce productivity across manufacturing shifts, achieving 100% user adoption and 99% data reliability.","<strong>Rewards & Payroll Integration:</strong> Developed <em>dynamic employee rewards</em> with payroll integration to automate incentive payments, supporting platform-wide <em>activation growth from 69% to 80% and engagement growth from 80% to 88%</em>.","<strong>Data Automation:</strong> Built a computer use agent to ingest and standardize data from <em>15+ scheduling and POS systems</em>, contributing to <em>$300K in annual operational savings and shortening onboarding time by 50%</em>."]},
{company:'Futronics',date:'12.2024 - 07.2025',place:'Los Angeles, CA',title:'Senior Product Manager',tags:['Healthcare robotics','AI scheduling','IoT'],metrics:[["20+", "demos"], ["2", "pilot sites"], ["1", "autonomous wheelchair developed"]],bullets:["<strong>Cross-Functional Leadership:</strong> Defined the product roadmap and led backlog prioritization, sprint execution, and feedback loops across Robotics, IoT, AI, Software, and Design teams.","<strong>Product Launch:</strong> Piloted an <em>AI-powered robotics scheduling system</em> at two hospital and elderly care centers.","<strong>Autonomous Navigation:</strong> Led development of an <em>autonomous wheelchair</em> with real-time navigation, obstacle avoidance, and patient safety features."]},
{company:'Amazon Web Services',date:'05.2023 - 08.2023',place:'Seattle, WA',title:'Senior Product Manager · MBA Intern',tags:['Cloud SaaS','Customer discovery','Product analytics'],metrics:[["20%", "projected improvement in customer retention"], ["$85M", "projected annual value"], ["$24M", "potential reporting operations savings"]],bullets:["<strong>Product Development:</strong> Spearheaded an <em>AI reporting dashboard</em> for AWS Managed Services to communicate service value and impact, with a projected 20% improvement in customer retention.","<strong>Customer Discovery & Go-to-Market:</strong> Segmented customers through <em>80+ user interviews</em> and developed a targeted go-to-market strategy with a projected 10% expansion in market reach.","<strong>Product Analytics:</strong> Used analytics to refine experience and performance, <em>improving conversion funnels by 25%</em> and identifying potential reporting operations savings of up to $24M."]},
{company:'Skedulo',date:'04.2022 - 07.2022',place:'Ho Chi Minh City, Vietnam',title:'Product Manager · Pre-MBA',tags:['Healthcare scheduling','Rostering','User experience'],metrics:[["35%", "sales increase after redesign"], ["+$4M", "expected annual recurring revenue growth"], ["$1M", "up to annual churn prevented"]],bullets:["<strong>Team Leadership:</strong> Led an eight-member team on <em>AI healthcare scheduling and rostering software</em> representing 40% of company sales.","<strong>Product Roadmap:</strong> Recommended north star metrics and partnered with global product and strategy teams on a roadmap that increased expected revenue growth from $11M to $15M.","<strong>UX Redesign:</strong> Led a user-focused interface redesign that improved engagement and <em>increased sales by 35%</em>.","<strong>Product Design:</strong> Led design and development of a new rostering product, <em>preventing up to $1M in annual churn</em>."]},
{company:'B3 Networks · Product',date:'12.2018 - 05.2021',place:'Ho Chi Minh City, Vietnam',title:'Product Manager',tags:['Cloud communications','NLP','APAC go-to-market'],metrics:[["2×", "product revenue, from $1M to $2M"], ["50%", "faster customer response times"], ["95%", "customer satisfaction, up from 88%"]],bullets:["<strong>Cross-Functional Leadership:</strong> Led a 10-member cross-functional team in developing the cloud contact center product roadmap for Asia, <em>increasing revenue from $1M to $2M</em> and raising the product’s share of revenue from 12% to 20%.", "<strong>New Product Development:</strong> Developed and launched Genie, an AI chatbot that streamlined customer interactions, <em>cut response times by 50%</em>, and raised customer satisfaction from 88% to 95%.", "<strong>Product Improvement:</strong> Conducted market research and user interviews, wrote 200+ user stories, and led backlog refinement and retrospectives. Removed 50% of underperforming features and <em>increased user engagement by 30%</em>.", "<strong>Go-to-Market:</strong> Developed a strategy for telecom and enterprise clients in Asia. Ran regional marketing campaigns and product demos and built strategic partnerships, <em>acquiring 40% new customers</em>.", "<strong>Product Launches:</strong> Launched 15+ cloud communications products in Asia, <em>generating $1M in annual revenue</em>."]},
{company:'B3 Networks · Accounts',date:'09.2016 - 12.2018',place:'Ho Chi Minh City, Vietnam',title:'Strategic Account Manager',tags:['Customer relationships','Sales enablement','Partnerships'],metrics:[["30%", "increase in customer satisfaction"], ["15%", "increase in annual recurring revenue"], ["5%", "improvement in contribution margin"]],bullets:["<strong>Account Management:</strong> Managed multiyear contracts with six Fortune 500 clients, providing tailored solutions and ongoing support. <em>Increased customer satisfaction by 30%</em> and annual recurring revenue by 15%.", "<strong>Partnership Development:</strong> Led five account managers in developing go-to-market products and redesigning the partnership strategy for ten strategic telecom partners in Asia, <em>improving contribution margin by 5%</em>."]}
];
const brands=[["https://arraycorp.com/", "https://a.storyblok.com/f/289207482902754/468x116/efad263357/logo-wordmark.svg"], ["https://www.futronicsus.com/", "https://cdn.builtin.com/cdn-cgi/image/f=auto,fit=contain,w=200,h=200,q=100/sites/www.builtin.com/files/2022-09/logo_1.jpeg"], ["https://aws.amazon.com/", "https://a0.awsstatic.com/libra-css/images/site/touch-icon-ipad-144-smile.png"], ["https://www.skedulo.com/", "https://assets.skedulo.com/assets/design/skedulo-design-system/ui/nav-logo-word.svg"], ["https://www.b3networks.com/", "https://images.squarespace-cdn.com/content/v1/605946bb59f141190828615d/f34ab602-4525-41e3-ade8-bccadf28d6e2/B3+NETWORKS.png?format=1500w"]];
const companyOrder = [0, 2, 1, 3, 4];
const companies = companyOrder.map(index => {
  const [website, logo] = brands[index];
  return {
    website,
    logo,
    name: index === 4 ? 'B3 Networks (formerly Hoiio)' : roles[index].company,
    roles: index === 4 ? roles.slice(4) : [roles[index]],
  };
});

const list = document.querySelector('#roles');
const panel = document.querySelector('#role-detail');

list.innerHTML = companies.map((company, index) => `
  <button class="company-tile" type="button" id="company-${index}"
    aria-label="${company.name}" aria-controls="role-detail" aria-expanded="false"
    data-company="${index}">
    <img class="role-logo" src="${company.logo}" alt="">
  </button>`).join('');

function renderRole(r, company) {
  return `<section class="company-role"><div class="detail-meta"><span>${r.date}</span><span>${r.place}</span></div><h3>${r.title}</h3><a class="company company-link" href="${company.website}" target="_blank" rel="noopener noreferrer"><img class="detail-logo" src="${company.logo}" alt="${company.name} logo"><span>${company.name}<small>Visit company website</small></span></a><div class="tag-row">${r.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div><div class="metrics">${r.metrics.map(m=>`<div class="metric"><strong>${m[0]}</strong><span>${m[1]}</span></div>`).join('')}</div><h4>THE WORK & THE IMPACT</h4><ul>${r.bullets.map(b=>`<li>${b}</li>`).join('')}</ul></section>`;
}

list.addEventListener('click', event => {
  const button = event.target.closest('button[data-company]');
  if (!button) return;
  showCompany(button, button.getAttribute('aria-expanded') === 'false');
});

function showCompany(button, opening) {
  list.querySelectorAll('button').forEach(tile => {
    tile.setAttribute('aria-expanded', String(tile === button && opening));
  });
  panel.hidden = !opening;
  if (!opening) return;
  const company = companies[Number(button.dataset.company)];
  panel.setAttribute('aria-labelledby', button.id);
  panel.innerHTML = company.roles.map(role => renderRole(role, company)).join('');
}

showCompany(list.querySelector('[data-company="0"]'), true);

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

const careerChat = document.querySelector('#career-chat');
if (careerChat) {
  const chatLog = careerChat.querySelector('.chat-messages');
  const chatInput = careerChat.querySelector('input');
  const plain = html => html.replace(/<[^>]+>/g, '');
  const ignore = new Set('about a an and are at can did do does for from had has her how i in is it me of on or she the tell to was were what when where which who with work worked you your ariel'.split(' '));
  const aliases = [
    /\barray\b/i, /\bfutronics\b/i, /\b(aws|amazon)\b/i,
    /\bskedulo\b/i, /\b(b3|hoiio)\b/i, /\b(b3|hoiio)\b/i,
  ];
  let recentRoles = [];
  let recentCase;
  const cases = typeof careerCases === 'undefined' ? [] : careerCases;

  function answerQuestion(question) {
    const text = question.toLowerCase();
    const terms = [...new Set(text.match(/[a-z0-9]+/g) || [])]
      .filter(term => term.length > 1 && !ignore.has(term));
    const named = roles.filter((role, index) => aliases[index].test(text));
    if (/\b(education|mba|cmu|university|degree|studied|ftu|school)\b/.test(text) && !named.length) {
      const degrees = Array.from(document.querySelectorAll('.schools article'), school =>
        school.querySelector('h3').textContent.trim() + ' — ' + school.querySelector('.degree').textContent.trim());
      return { intro: 'Education', items: degrees, link: ['#education', 'View education'] };
    }
    if (/\b(skills|expertise|toolkit)\b/.test(text) && !named.length && terms.length < 3) {
      const items = Array.from(document.querySelectorAll('.skill-card'), card =>
        card.querySelector('h3').textContent + ' — ' +
        Array.from(card.querySelectorAll('li'), li => li.textContent).join(', '));
      return { intro: 'Skills and continued learning', items, link: ['#expertise', 'View skills'] };
    }
    if (/\b(career journey|career overview|background|tell me about (ariel|yourself)|work experience|companies)\b/.test(text) && !named.length) {
      return { intro: 'Career overview', items: roles.map(role => role.title + ' at ' + role.company + ' (' + role.date + ')'), link: ['#journey', 'View experience'] };
    }

    const scoped = named.length ? named :
      /\b(there|that role|those|it|and what)\b/.test(text) ? recentRoles : [];
    if (scoped.length && /\b(when|dates|duration|how long|titles?)\b/.test(text)) {
      recentRoles = scoped;
      return { intro: 'Roles and dates', items: scoped.map(role =>
        role.title + ' at ' + role.company + ' (' + role.date + ')'), link: ['#journey', 'View experience'] };
    }
    if (scoped.length && /\b(impact|metrics|results)\b/.test(text) && terms.filter(term => !/^(impact|metrics|results|array|aws|amazon|futronics|skedulo|hoiio|b3|networks)$/.test(term)).length === 0) {
      recentRoles = scoped;
      return { intro: 'Reported outcomes', items: scoped.flatMap(role =>
        role.metrics.map(([value, label]) => value + ' — ' + label)), link: ['#journey', 'View experience'] };
    }
    if (/\b(home depot|venera|capstone|applied ai projects)\b/.test(text)) {
      const projects = Array.from(document.querySelectorAll('.applied-projects li'), li => li.innerText.trim().replace(/\s+/g, ' '));
      return { intro: 'Applied AI projects', items: projects, link: ['#education', 'View education projects'] };
    }

    const topicTerms = terms.filter(term => !/^(array|aws|amazon|futronics|skedulo|hoiio|b3|networks|inc|corporation|experience|role|product|manager|other|more|details|first|second|compare|versus|difference|differ)$/.test(term));
    const casePool = cases.filter(entry => !scoped.length || scoped.includes(roles[entry.role]));
    const ranked = casePool.map(entry => {
      const keywords = new Set(entry.terms.split(' '));
      return { entry, score: topicTerms.reduce((sum, term) => sum + Number(keywords.has(term)), 0) };
    }).sort((a, b) => b.score - a.score);
    const followUp = recentCase && !named.length &&
      /^(?:and )?(?:tell me more|more details|what (?:changed|were the results)|how did (?:that|it) work)\b/.test(text);
    const comparing = new Set(named.map(role => role.company.split(' · ')[0])).size > 1;
    const compareMatches = named.map(role => ranked.find(item => item.entry.role === roles.indexOf(role)))
      .filter(item => item && (!topicTerms.length || item.score > 0));
    const strongest = ranked[0];
    const broadTopic = !scoped.length && /\b(examples|where|across|companies|healthcare|leadership)\b/.test(text);
    const picked = followUp ? [recentCase] : comparing ? compareMatches.map(item => item.entry) :
      broadTopic ? ranked.filter(item => item.score > 0).slice(0, 3).map(item => item.entry) :
      strongest && (strongest.score > 0 || (!topicTerms.length && scoped.length)) ? [strongest.entry] : [];
    if (picked.length) {
      recentCase = picked[0];
      recentRoles = [...new Set(picked.map(entry => roles[entry.role]))];
      return {
        intro: picked.length === 1 ? picked[0].title : 'Relevant examples',
        items: picked.flatMap(entry => [
          (picked.length > 1 ? entry.title + ' — ' : '') + entry.summary, ...entry.facts,
        ]),
        link: ['#journey', 'View career journey'],
      };
    }

    const candidates = (scoped.length ? scoped : roles).flatMap(role =>
      role.bullets.map(bullet => {
        const words = new Set((plain(bullet).toLowerCase() + ' ' + role.tags.join(' ').toLowerCase()).match(/[a-z0-9]+/g) || []);
        return { role, bullet: plain(bullet), score: topicTerms.reduce((score, term) => score + Number(words.has(term)), 0) };
      }));
    const matches = candidates.filter(item => item.score > 0 || (!topicTerms.length && scoped.length))
      .sort((a, b) => b.score - a.score).slice(0, 3);
    if (!matches.length) {
      return { intro: 'I couldn’t find that in the portfolio. Try a company name or a topic like AI agents, robotics, retention, or education.' };
    }
    recentRoles = scoped.length ? scoped : [...new Set(matches.map(item => item.role))];
    return {
      intro: 'From Ariel’s experience',
      items: matches.map(({ role, bullet }) => role.company + ' — ' + bullet),
      link: ['#journey', 'View career journey'],
    };
  }

  function addMessage(label, question, answer) {
    const message = document.createElement('div');
    message.className = 'chat-message' + (question ? ' chat-message--question' : '');
    const title = document.createElement('strong');
    title.textContent = label;
    const content = document.createElement('p');
    content.textContent = question || answer.intro;
    message.append(title, content);
    if (answer?.items?.length) {
      const entries = document.createElement('ul');
      for (const item of answer.items) {
        const li = document.createElement('li');
        li.textContent = item;
        entries.append(li);
      }
      message.append(entries);
    }
    if (answer?.link) {
      const link = document.createElement('a');
      [link.href, link.textContent] = answer.link;
      message.append(link);
    }
    chatLog.append(message);
    chatLog.scrollTop = chatLog.scrollHeight;
  }

  function ask(question) {
    const cleaned = question.trim();
    if (!cleaned) return;
    addMessage('You', cleaned);
    addMessage('Portfolio assistant', '', answerQuestion(cleaned));
    chatInput.value = '';
    chatInput.focus();
  }

  careerChat.addEventListener('keydown', event => {
    if (event.key === 'Escape' && careerChat.open) {
      careerChat.open = false;
      careerChat.querySelector('summary').focus();
    }
  });

  careerChat.querySelector('form').addEventListener('submit', event => {
    event.preventDefault();
    ask(chatInput.value);
  });
  for (const prompt of careerChat.querySelectorAll('.chat-prompts button')) {
    prompt.addEventListener('click', () => ask(prompt.textContent));
  }
}
