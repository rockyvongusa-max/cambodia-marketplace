(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))t(o);new MutationObserver(o=>{for(const e of o)if(e.type==="childList")for(const u of e.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&t(u)}).observe(document,{childList:!0,subtree:!0});function c(o){const e={};return o.integrity&&(e.integrity=o.integrity),o.referrerPolicy&&(e.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?e.credentials="include":o.crossOrigin==="anonymous"?e.credentials="omit":e.credentials="same-origin",e}function t(o){if(o.ep)return;o.ep=!0;const e=c(o);fetch(o.href,e)}})();function h(n){const i=document.createElement("div");return i.innerHTML=n.trim(),i.firstElementChild}const L=[{id:"all",label:"All Category"},{id:"vehicles",label:"Cars and Vehicles"},{id:"phones",label:"Phones & Tablets"},{id:"electronics",label:"Electronics & Appliances"},{id:"realestate",label:"House & Lands"},{id:"jobs",label:"Jobs"},{id:"services",label:"Services"},{id:"furniture",label:"Furniture & Decor"},{id:"fashion",label:"Fashion & Beauty"},{id:"pets",label:"Pets"},{id:"foods",label:"Foods"}],P="km_ads";function b(){const n=localStorage.getItem(P);if(n)try{return JSON.parse(n)}catch{}const i=[{id:"demo-1",category:"phones",title:"Free Delivery iPhone 16 Pro 256g",description:"Brand new iPhone 16 Pro 256GB with full box and warranty. Free delivery within Phnom Penh.",price:1159,currency:"$",location:"Phnom Penh",condition:"New",createdAt:new Date().toISOString()},{id:"demo-2",category:"realestate",title:"Serviced Apartment with Pool and Gym in BKK1",description:"One bedroom serviced apartment, fully furnished, with swimming pool and gym access.",price:500,currency:"$",location:"Phnom Penh",condition:"Like New",createdAt:new Date(Date.now()-1e3*60*60*5).toISOString(),attributes:{bedrooms:1,bathrooms:1,areaM2:50}},{id:"demo-3",category:"jobs",title:"Marketing Officer",description:"Marketing officer role with 1 year+ experience preferred. Full-time position in Phnom Penh.",price:350,currency:"$",location:"Phnom Penh",condition:"Full-time",createdAt:new Date(Date.now()-1e3*60*60*48).toISOString(),attributes:{jobType:"Full-time",experience:"1 Year+"}}];return $(i),i}function $(n){localStorage.setItem(P,JSON.stringify(n))}function D(n){const i=b();return i.unshift(n),$(i),n}function C(n){const i=b(),c=h(`
    <form class="search" autocomplete="off">
      <input class="input" name="q" placeholder="What are you looking for..." />
      <select class="select" name="category">
        ${L.map(r=>`<option value="${r.id}">${r.label}</option>`).join("")}
      </select>
      <select class="select" name="location">
        <option value="">Any location</option>
        <option value="Phnom Penh">Phnom Penh</option>
        <option value="Siem Reap">Siem Reap</option>
      </select>
      <button class="btn primary" type="submit" data-close>Search</button>
    </form>
  `),t=h('<div class="grid" id="adGrid"></div>'),o=h('<div class="pagination"></div>');let e={query:"",category:"all",location:"",page:1,pageSize:6};function u(){const r=e.query.trim().toLowerCase();return i.filter(a=>{const s=!r||[a.title,a.description,a.location].join(" ").toLowerCase().includes(r),l=e.category==="all"||a.category===e.category,d=!e.location||a.location===e.location;return s&&l&&d})}function A(r){return r.currency==="$"?`$${r.price.toLocaleString()}`:r.currency==="៛"?`${r.price.toLocaleString()} ៛`:`${r.price}`}function N(r){const a=Date.now()-Date.parse(r),s=Math.floor(a/6e4);if(s<1)return"Just now";if(s<60)return`${s}m ago`;const l=Math.floor(s/60);return l<24?`${l}h ago`:`${Math.floor(l/24)}d ago`}function m(){t.innerHTML="";const r=u(),a=Math.max(1,Math.ceil(r.length/e.pageSize));e.page>a&&(e.page=a);const s=(e.page-1)*e.pageSize,l=r.slice(s,s+e.pageSize);if(!l.length){t.innerHTML='<div class="empty">No ads match your filters yet.</div>',o.innerHTML="";return}l.forEach(p=>{const S=Object.assign(document.createElement("article"),{className:"card",dataset:{route:`#/ad/${p.id}`}});S.innerHTML=`
        <div class="card-body">
          <div class="meta"><span class="condition">${p.condition||"Used"}</span><span>${p.location||""}</span><span>${N(p.createdAt)}</span></div>
          <div class="title">${p.title}</div>
          <div class="price">${A(p)}</div>
        </div>
      `,t.appendChild(S)}),o.innerHTML="";const d=document.createElement("button");d.className="btn",d.textContent="Prev",d.disabled=e.page<=1,d.addEventListener("click",()=>{e.page>1&&(e.page-=1),m()});const w=document.createElement("span");w.textContent=`Page ${e.page} / ${a}`;const f=document.createElement("button");f.className="btn",f.textContent="Next",f.disabled=e.page>=a,f.addEventListener("click",()=>{e.page<a&&(e.page+=1),m()}),o.append(d,w,f)}const g=h('<div class="categories" id="categoryNav"></div>');L.forEach(r=>{const a=document.createElement("div");a.className="category",a.textContent=r.label,a.dataset.filter=r.id,r.id==="all"&&a.classList.add("active"),g.appendChild(a)}),g.addEventListener("click",r=>{const a=r.target.closest(".category");a&&(g.querySelectorAll(".category").forEach(s=>s.classList.remove("active")),a.classList.add("active"),e.category=a.dataset.filter,e.page=1,m())}),c.addEventListener("submit",r=>{r.preventDefault();const a=new FormData(c);e.query=(a.get("q")||"").trim(),e.category=a.get("category")||"all",e.location=a.get("location")||"",e.page=1,m()}),n.append(c,g,t,o),m()}function M(n){const i=document.createElement("form");i.className="form",i.innerHTML=`
    <h2>Post a New Ad</h2>
    <input class="input" name="title" placeholder="Ad title" required />
    <select class="select" name="category" required>
      <option value="" disabled selected>Select category</option>
      <option value="vehicles">Cars and Vehicles</option>
      <option value="phones">Phones & Tablets</option>
      <option value="computers">Computers & Accessories</option>
      <option value="electronics">Electronics & Appliances</option>
      <option value="realestate">House & Lands</option>
      <option value="jobs">Jobs</option>
      <option value="services">Services</option>
      <option value="furniture">Furniture & Decor</option>
      <option value="fashion">Fashion & Beauty</option>
      <option value="pets">Pets</option>
      <option value="foods">Foods</option>
    </select>
    <textarea class="textarea" name="description" placeholder="Describe what you're selling or offering..." required></textarea>
    <div class="form-row">
      <input class="input" name="price" type="number" placeholder="Price" required />
      <select class="select" name="currency">
        <option value="$">USD ($)</option>
        <option value="៛">KHR (៛)</option>
      </select>
    </div>
    <select class="select" name="location" required>
      <option value="" disabled selected>Select location</option>
      <option value="Phnom Penh">Phnom Penh</option>
      <option value="Siem Reap">Siem Reap</option>
      <option value="Sihanoukville">Sihanoukville</option>
      <option value="Battambang">Battambang</option>
      <option value="Kampot">Kampot</option>
      <option value="Kep">Kep</option>
    </select>
    <select class="select" name="condition">
      <option value="New">New</option>
      <option value="Like New">Like New</option>
      <option value="Good">Good</option>
      <option value="Fair">Fair</option>
    </select>
    <div class="actions">
      <button type="button" class="btn" onclick="window.__navigate('#/')">Cancel</button>
      <button type="submit" class="btn primary">Publish Ad</button>
    </div>
  `,n.appendChild(i),i.addEventListener("submit",c=>{c.preventDefault();const t=new FormData(i),o={id:crypto.randomUUID(),category:t.get("category"),title:t.get("title"),description:t.get("description"),price:Number(t.get("price")||0),currency:t.get("currency")||"$",location:t.get("location"),condition:t.get("condition"),createdAt:new Date().toISOString()};D(o),window.__navigate(`#/ad/${o.id}`)})}function O(n,i){const t=b().find(e=>e.id===i);if(!t){n.innerHTML='<div class="detail"><h2>Ad not found</h2><button class="btn" data-route="#/">Back</button></div>';return}const o=document.createElement("article");o.className="detail",o.innerHTML=`
    <h2>${t.title||"Untitled ad"}</h2>
    <div class="price">
      ${t.currency==="$"?"$":""}${Number(t.price||0).toLocaleString()}${t.currency==="៛"?" ៛":""}
    </div>
    <div class="meta">
      <span>${t.category||""}</span>
      <span>${t.location||""}</span>
      <span>${t.condition||""}</span>
    </div>
    <p>${t.description||""}</p>
    <button class="btn" data-route="#/">Back to Browse</button>
    <button class="btn primary">Contact Seller</button>
  `,n.appendChild(o)}const v=document.getElementById("app");function F(){const n=location.hash||"#/";return n.startsWith("#/post")?{page:"post",id:n.split("/")[2]||null}:n.startsWith("#/ad/")?{page:"detail",id:n.split("/")[2]}:{page:"home"}}function y(n){location.hash=n}window.__navigate=y;function E(){const n=F();v.innerHTML="";const i=document.createElement("header");i.className="topbar",i.innerHTML=`
    <div class="brand" data-route="#/">Marketplace</div>
    <button class="btn primary" data-route="#/post">POST AD</button>
  `,v.appendChild(i);const c=document.createElement("main");c.className="container",n.page==="home"?C(c):n.page==="post"?M(c):n.page==="detail"&&O(c,n.id),v.appendChild(c),i.querySelectorAll("[data-route]").forEach(t=>{t.addEventListener("click",o=>{o.preventDefault(),y(t.dataset.route)})}),c.querySelectorAll("[data-route]").forEach(t=>{t.addEventListener("click",o=>{const e=t.dataset.route;e&&(t.tagName==="A"&&t.hasAttribute("href")&&o.preventDefault(),y(e))})})}window.addEventListener("hashchange",E);window.addEventListener("load",E);
