const $ = s => document.querySelector(s)
const categories = ['培育钻裸石','彩色宝石','成品珠宝']
const labels = ['Lab-Grown Diamonds','Gemstones','Fine Jewelry']
const routes = ['diamonds','gems','jewelry']
const icons = {
 search:'M17 17l5 5M19 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
 heart:'M12 21L3 12C-2 5 7 0 12 7C17 0 26 5 21 12Z',
 bag:'M4 7h16l1 15H3ZM8 9V6a4 4 0 0 1 8 0v3',
 arrow:'M1 12h21m-6-6 6 6-6 6'
}
const icon = k => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[k]}"/></svg>`
const money = n => '¥ '+n.toLocaleString('zh-CN')
const main = $('main'), dialog = $('dialog')
let saved = {heart:[],bag:[]}
try { saved = JSON.parse(localStorage.moonindex || 'null') || saved } catch {}
for(const k of ['heart','bag']) saved[k]=saved[k].filter(id=>products.some(p=>p.id===id))
const has = (k,id) => saved[k].includes(id)
function header(page){
 $('nav').innerHTML = ['home',...routes,'all'].map((r,i)=>`<a class="${r===page?'active':''}" href="#${r}">${['首页',...categories,'全部商品'][i]}</a>`).join('')
 $('#tools').innerHTML = `<a href="#search" aria-label="搜索">${icon('search')}</a>`+['heart','bag'].map(k=>`<a href="#${k}" aria-label="${k==='bag'?'购物袋':'收藏'}">${icon(k)}${saved[k].length?'<b>'+saved[k].length+'</b>':''}</a>`).join('')
}
function favorite(p){
 return `<button class="heart" aria-label="收藏${p.name}" aria-pressed="${has('heart',p.id)}" onclick="toggleItem('heart',${p.id})">${icon('heart')}</button>`
}
function toggleItem(k,id){
 saved[k]=has(k,id)?saved[k].filter(n=>n!==id):[...saved[k],id]
 try{ localStorage.moonindex=JSON.stringify(saved) }catch{}
 if(location.hash==='#search'){
   header('search')
   showResults()
 }else render()
}
function cards(list,bag=false){
 if(!list.length)return '<div class="empty">暂无商品　<a href="#all">浏览全部商品 →</a></div>'
 return '<div class="grid">'+list.map(p=>`<article>
 <a href="#item-${p.id}"><div class="photo"><img loading="lazy" alt="${p.name}" src="${p.images[0]}"></div>
 <h3>${p.name}</h3><p>${p.spec}</p>${money(p.price)}</a>${favorite(p)}
 ${bag?`<button class="remove" onclick="toggleItem('bag',${p.id})">移除</button>`:''}</article>`).join('')+'</div>'
}
function home(){
 return `<section class="hero"><div>
 <small>LAB-GROWN DIAMONDS & GEMS</small>
 <h1>光有形，爱无界</h1>
 <p>精选培育钻石、彩色宝石与成品珠宝</p>
 <a class="btn" href="#all">探索全部商品 ${icon('arrow')}</a>
 </div></section>
 <section class="wrap"><div class="heading"><h2>按类别选购</h2><a href="#all">查看全部 ${icon('arrow')}</a></div>
 <div class="grid">${categories.map((c,i)=>`<a href="#${routes[i]}"><div class="photo category"><img src="${products.find(p=>p.category===i).images[0]}" alt=""></div><div class="heading"><h3>${c}</h3>${icon('arrow')}</div><em>${labels[i]}</em></a>`).join('')}</div>
 <h2 class="featured">精选商品</h2>${cards(products.slice(0,6))}</section>`
}
let current,selected
function detail(p){
 const i=p.category
 if(current!==p) selected=0
 current=p
 return `<div class="crumb"><a href="#home">首页</a>　/　<a href="#${routes[i]}">${categories[i]}</a>　/　${p.name}</div>
 <div class="detail"><div><button class="zoom" aria-label="查看大图" onclick="zoom()"><img id="picture" src="${p.images[selected]}" alt="${p.name}"></button>
 ${p.images.length>1?p.images.map((src,j)=>`<button class="thumb" onclick="selected=${j};render()"><img src="${src}" alt="图片 ${j+1}"></button>`).join(''):''}</div>
 <div class="info"><em>${labels[i]}</em><h2>${p.name}</h2><p>${p.spec}</p><h3>${money(p.price)}</h3>
 <p>商品编号　MI-${String(p.id).padStart(3,'0')}</p>
 ${p.youtube?`<a class="video" href="${p.youtube}" target="_blank" rel="noopener">▷　观看 YouTube 视频 ↗</a>`:''}
 <div class="actions"><button class="btn" onclick="toggleItem('bag',${p.id})">${icon('bag')}${has('bag',p.id)?'从购物袋移除':'加入购物袋'}</button>${favorite(p)}</div>
 ${has('bag',p.id)?'<a href="#bag">查看购物袋 →</a>':''}</div></div>
 <h2 class="featured">同类商品</h2>${cards(products.filter(x=>x.category===i&&x!==p))}`
}
function zoom(){
 $('#popup').innerHTML=`<img src="${current.images[selected]}" alt="${current.name}">`
 dialog.showModal()
}
function inquiry(){
 $('#popup').innerHTML='<h3>询价清单</h3><textarea aria-label="询价清单" readonly></textarea><p>可复制清单，向商家咨询。</p>'
 const box=$('textarea')
 box.value='您好，想咨询以下商品的价格与库存：\n'+products.filter(p=>has('bag',p.id)).map(p=>'MI-'+String(p.id).padStart(3,'0')+' '+p.name+' '+p.spec).join('\n')
 dialog.showModal()
 box.select()
}
function showResults(){
 const q=$('input').value.trim().toLowerCase()
 $('#results').innerHTML=cards(products.filter(p=>[p.name,p.spec,categories[p.category],labels[p.category]].join(' ').toLowerCase().includes(q)))
}
function render(){
 const page=location.hash.slice(1)||'home'
 const p=products.find(x=>page==='item-'+x.id)
 const i=routes.indexOf(page)
 const title=categories[i]||({all:'全部商品',bag:'购物袋',heart:'我的收藏',search:'搜索商品'})[page]
 header(p?routes[p.category]:page)
 document.title=(p?.name||title||'培育钻石与珠宝')+' | MOON PETAL'
 if(p) main.innerHTML='<section class="wrap">'+detail(p)+'</section>'
 else if(page==='home'||!title) main.innerHTML=home()
 else {
 const list=products.filter(x=>i>=0?x.category===i:['bag','heart'].includes(page)?has(page,x.id):true)
 main.innerHTML=`<section class="wrap"><h2>${title}</h2>
 ${page==='search'?'<input type="search" aria-label="搜索商品" placeholder="搜索名称、分类或规格" oninput="showResults()">':''}
 ${page==='bag'&&list.length?`<div class="summary">参考合计　${money(list.reduce((s,x)=>s+x.price,0))}<button class="btn" onclick="inquiry()">生成询价清单</button></div>`:''}
 <div id="results">${cards(list,page==='bag')}</div></section>`
 if(page==='search') $('input').focus()
 }
}
window.onhashchange=()=>{dialog.close();render();window.scrollTo(0,0)}
render()
