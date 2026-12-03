(() => {
  'use strict';
  const records = window.WORKFLOW_CATALOGUE;
  const byId = id => document.getElementById(id);
  const grid = byId('workflow-grid');
  const search = byId('query');
  const category = byId('category');
  const pagination = byId('pagination');
  const status = byId('results-status');
  const perPage = 10;
  const terms = new Map(records.map(item => [item.id,
    [item.id, item.title, item.original, item.description, item.category, 'n8n JSON', ...item.tools, ...item.steps].join(' ').toLowerCase()
  ]));
  let page = 1;
  function el(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  }
  function nodeImage(file) {
    const image = el('img','node-art');
    image.src = '../assets/node-icons/' + file;
    image.alt = '';
    image.width = 28;
    image.height = 28;
    image.loading = 'lazy';
    return image;
  }
  function workflowCard(item) {
    const card = el('article','workflow-card');
    const meta = el('div','card-meta');
    meta.append(el('span','','NextStep Automate · '+item.category),el('span','code-id',item.id));
    const header = el('div','card-heading');
    header.append(meta,el('h2','',item.title),el('p','',item.description));
    const flow = el('ol','card-flow');
    flow.setAttribute('aria-label','Workflow overview');
    item.steps.forEach((step, index) => {
      const part = el('li'), box = el('span','node-symbol');
      box.append(nodeImage(item.stepIcons[index]));
      part.append(box,el('span','node-label',step));flow.append(part);
    });
    const nodes = el('details','node-list');
    nodes.append(el('summary','','View all node types (' + item.nodeTypes.length + ')'));
    const types = el('ul');
    for (const [name,file] of item.nodeTypes) {
      const type = el('li');
      type.append(nodeImage(file),document.createTextNode(name));
      types.append(type);
    }
    nodes.append(types);
    function inclusions(lines) {
      const list = el('ul','offer-inclusions');
      lines.forEach(line => list.append(el('li','',line)));
      return list;
    }
    const diy = el('div','offer');
    const download = el('a','offer-action','Download free JSON');
    
    download.href = 'downloads/' + item.slug + '.json';
    download.download = item.slug + '.json';
    download.setAttribute('aria-label','Download JSON for ' + item.title);
    diy.append(el('h3','','Do it yourself'),inclusions([item.nodes+' workflow nodes','Editable n8n JSON','Import into your instance']),download);
    const service = el('div','offer done');
    const implement = el('a','offer-action','Implement it for me');
    const params = new URLSearchParams({workflow:item.id, title:item.title});
    implement.href = '../services/custom-ai-agents.html?' + params + '#contactForm';
    implement.setAttribute('aria-label','Implement it for me: ' + item.title);
    service.append(el('h3','','Done for you'),inclusions(['Tool integration','Workflow customisation','Testing and handover']),implement);
    const offers = el('div','offers');offers.append(diy,service);
    card.append(header,flow,nodes,offers);
    return card;
  }
  function urlFor(p) {
    const url = new URL(location.href);
    for (const [k,v] of [['q',search.value.trim()],['category',category.value],['page',p > 1 ? String(p) : '']]) {
      if (v) url.searchParams.set(k,v); else url.searchParams.delete(k);
    }
    return url;
  }
  function render() {
    const words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const result = records.filter(r => (!category.value || category.value === r.category) && words.every(w => terms.get(r.id).includes(w)));
    const pages = Math.max(1,Math.ceil(result.length/perPage));
    page = Math.max(1,Math.min(page,pages));
    const start = (page-1)*perPage;
    grid.replaceChildren(...result.slice(start,start+perPage).map(workflowCard));
    status.textContent = result.length ? 'Showing '+(start+1)+'–'+Math.min(start+perPage,result.length)+' of '+result.length+' workflows' : 'No matching workflows';
    pagination.replaceChildren();
    if (!result.length) {
      const empty = el('div','empty');
      empty.append(el('h2','','No workflows found'),el('p','','Try another tool, workflow ID or category.'));
      const reset = el('button','btn btn-navy','Clear filters');
      reset.onclick = () => { search.value=''; category.value=''; update(1,'push'); search.focus(); };
      empty.append(reset);grid.append(empty);return;
    }
    if (pages < 2) return;
    const pageLink = (label,target) => {
      const disabled = target < 1 || target > pages;
      const link = el(disabled ? 'span' : 'a','page-link',label);
      if (disabled) link.setAttribute('aria-disabled','true'); else {
        link.href = urlFor(target);
        link.onclick = event => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          event.preventDefault();update(target,'push');
          status.tabIndex=-1;status.focus({preventScroll:true});status.scrollIntoView({block:'start'});
        };
      }
      return link;
    };
    pagination.append(pageLink('Previous',page-1),el('strong','','Page '+page+' of '+pages),pageLink('Next',page+1));
  }
  function update(next,mode) {
    page = next;render();
    try { history[mode==='push'?'pushState':'replaceState'](null,'',urlFor(page)); } catch { /* File previews may restrict history. */ }
  }
  function fromAddress() {
    const p = new URLSearchParams(location.search);
    search.value = p.get('q') || '';category.value = p.get('category') || '';
    if (category.selectedIndex<0) category.value='';
    const requested = Number(p.get('page'));
    page = Number.isSafeInteger(requested) && requested>0 ? requested : 1;render();
  }
  search.addEventListener('input',()=>update(1,'replace'));
  category.addEventListener('change',()=>update(1,'push'));
  window.addEventListener('popstate',fromAddress);
  fromAddress();
})();
