/* Bộ tạo trang tĩnh cho SEO — dùng chung cho trang quản trị (trình duyệt) và công cụ dòng lệnh (Node).
   Từ index.html gốc + content/site.json, sinh ra:
   /du-an/, /du-an/<ten-du-an>/, /ho-so/, /lien-he/, 404.html, sitemap.xml, robots.txt
   Mỗi trang có tiêu đề, mô tả, ảnh chia sẻ, đường dẫn chuẩn và dữ liệu có cấu trúc riêng. */
(function(g){
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const cut=(s,n=160)=>{s=String(s||'').replace(/\s+/g,' ').trim();return s.length>n?s.slice(0,n-1).replace(/\s+\S*$/,'')+'…':s};
 const arr=v=>Array.isArray(v)?v.filter(Boolean):[];
 const json=o=>JSON.stringify(o).replace(/</g,'\\u003c');

 function build({html,data,site,existing=[],today}){
  site=site.replace(/\/?$/,'/');
  const S=(data&&data.settings)||{},P=arr(data&&data.projects).filter(p=>p&&p.slug),TH=(data&&data.anhNho)||{};
  const name=S.ten||'Portfolio',role=S.chucDanh||'';
  const abs=p=>!p?'':/^https?:/.test(p)?p:site+String(p).replace(/^\//,'');
  const day=today||new Date().toISOString().slice(0,10);
  const person={'@type':'Person','@id':site+'#nguoi','name':name,'jobTitle':role,'url':site,'description':cut(S.gioiThieu,300)};
  if(S.email)person.email='mailto:'+S.email;
  const same=[S.facebook,S.behance,S.instagram].filter(x=>/^https?:\/\//.test(x||''));if(same.length)person.sameAs=same;
  if(S.anhDaiDien)person.image=abs(S.anhDaiDien);
  const defImg=S.anhChiaSe||(P.find(p=>p.anhBia)||{}).anhBia||'favicon.svg';
  const crumbs=list=>({'@type':'BreadcrumbList','itemListElement':list.map(([n,u],i)=>({'@type':'ListItem','position':i+1,'name':n,'item':u}))});

  function head({title,desc,path,img,type='website',ld,noindex}){
   const u=site+path,t=TH[img];
   let h=`<title>${esc(title)}</title>\n<meta name="description" content="${esc(desc)}">\n`;
   if(noindex)h+='<meta name="robots" content="noindex">\n';else h+=`<link rel="canonical" href="${esc(u)}">\n`;
   h+=`<meta property="og:type" content="${type}">\n<meta property="og:site_name" content="${esc(name)}">\n<meta property="og:locale" content="vi_VN">\n<meta property="og:title" content="${esc(title)}">\n<meta property="og:description" content="${esc(desc)}">\n<meta property="og:url" content="${esc(u)}">\n<meta property="og:image" content="${esc(abs(img))}">\n`;
   if(t&&t[2]&&t[3])h+=`<meta property="og:image:width" content="${+t[2]}">\n<meta property="og:image:height" content="${+t[3]}">\n`;
   h+=`<meta property="og:image:alt" content="${esc(title)}">\n<meta name="twitter:card" content="summary_large_image">\n`;
   if(ld)h+=`<script type="application/ld+json">${json({'@context':'https://schema.org','@graph':ld})}</script>\n`;
   return h;
  }
  function page(o,noscript){
   let out=html.replace(/<!--seo-->[\s\S]*?<!--\/seo-->/,'<!--seo-->\n'+head(o)+'<!--/seo-->');
   if(noscript)out=out.replace(/<noscript>[\s\S]*?<\/noscript>/,'<noscript>'+noscript+'</noscript>');
   return out;
  }
  const ns=(h1,body,links)=>`<div style="padding:120px 24px;max-width:860px;margin:auto"><h1>${esc(h1)}</h1>${body}${links?`<ul>${links.map(([u,t])=>`<li><a href="${esc(u)}">${esc(t)}</a></li>`).join('')}</ul>`:''}</div>`;
  const plinks=P.map(p=>['/du-an/'+p.slug+'/',p.ten]);
  const files={},urls=[];
  const add=(path,content,pri,mod)=>{files[path]=content};
  const homeTitle=`${name}${role?' — '+role:''}`;
  const homeDesc=cut(S.gioiThieuNgan||S.gioiThieu||`Portfolio kiến trúc và nội thất của ${name}.`);
  add('index.html',page({title:homeTitle,desc:homeDesc,path:'',img:defImg,ld:[{'@type':'WebSite','@id':site+'#web','url':site,'name':name,'inLanguage':'vi'},person]},ns(homeTitle,`<p>${esc(homeDesc)}</p>`,[['/du-an/','Dự án'],['/ho-so/','Hồ sơ'],['/lien-he/','Liên hệ']])));
  urls.push(['',day,'1.0']);
  const listTitle=`Dự án kiến trúc & nội thất | ${name}`,listDesc=cut(`Tuyển chọn ${P.length} dự án kiến trúc, nội thất và diễn họa 3D của ${name}.`);
  add('du-an/index.html',page({title:listTitle,desc:listDesc,path:'du-an/',img:defImg,ld:[{'@type':'CollectionPage','name':listTitle,'url':site+'du-an/','mainEntity':{'@type':'ItemList','itemListElement':P.map((p,i)=>({'@type':'ListItem','position':i+1,'url':site+'du-an/'+p.slug+'/','name':p.ten}))}},crumbs([['Trang chủ',site],['Dự án',site+'du-an/']])]},ns('Dự án',`<p>${esc(listDesc)}</p>`,plinks)));
  urls.push(['du-an/',day,'0.9']);
  for(const p of P){
   const t=`${p.ten} — ${[p.theLoai||p.loai,p.diaDiem].filter(Boolean).join(', ')} | ${name}`;
   const d=cut(p.moTa||`${p.ten}: dự án ${p.loai||''} ${p.diaDiem?'tại '+p.diaDiem:''}.`);
   const imgs=[p.anhBia,...arr(p.thuVien),...arr(p.banVe),...arr(p.anhThucTe)].filter(Boolean);
   const work={'@type':'CreativeWork','name':p.ten,'url':site+'du-an/'+p.slug+'/','description':d,'genre':[p.loai,p.theLoai].filter(Boolean).join(' – ')||undefined,'dateCreated':p.nam?String(p.nam):undefined,'locationCreated':p.diaDiem?{'@type':'Place','name':p.diaDiem}:undefined,'creator':{'@id':site+'#nguoi'},'image':imgs.slice(0,10).map(abs),'inLanguage':'vi'};
   add(`du-an/${p.slug}/index.html`,page({title:t,desc:d,path:`du-an/${p.slug}/`,img:p.anhBia||defImg,type:'article',ld:[work,person,crumbs([['Trang chủ',site],['Dự án',site+'du-an/'],[p.ten,site+'du-an/'+p.slug+'/']])]},
    ns(p.ten,`<p>${esc([p.loai,p.theLoai,p.diaDiem,p.nam,p.dienTich].filter(Boolean).join(' · '))}</p>${String(p.moTa||'').split(/\n+/).filter(Boolean).map(x=>`<p>${esc(x)}</p>`).join('')}${imgs.length?`<img src="/${esc(imgs[0])}" alt="${esc(p.ten)}" width="800">`:''}`,[['/du-an/','← Tất cả dự án']])));
   urls.push([`du-an/${p.slug}/`,day,'0.8',imgs.slice(0,10)]);
  }
  const cvTitle=`Hồ sơ | ${name}`,cvDesc=cut(S.gioiThieu||homeDesc);
  add('ho-so/index.html',page({title:cvTitle,desc:cvDesc,path:'ho-so/',img:S.anhDaiDien||defImg,type:'profile',ld:[{'@type':'ProfilePage','url':site+'ho-so/','mainEntity':person},crumbs([['Trang chủ',site],['Hồ sơ',site+'ho-so/']])]},ns(name,`<p>${esc(role)}</p><p>${esc(S.gioiThieu||'')}</p>${S.trietLy?`<p>${esc(S.trietLy)}</p>`:''}`,null)));
  urls.push(['ho-so/',day,'0.7']);
  const ctTitle=`Liên hệ | ${name}`,ctDesc=cut(`Liên hệ ${name} để trao đổi về diễn họa 3D, thiết kế kiến trúc và nội thất.`);
  add('lien-he/index.html',page({title:ctTitle,desc:ctDesc,path:'lien-he/',img:defImg,ld:[{'@type':'ContactPage','url':site+'lien-he/','mainEntity':person},crumbs([['Trang chủ',site],['Liên hệ',site+'lien-he/']])]},ns('Liên hệ',`${S.email?`<p>Email: <a href="mailto:${esc(S.email)}">${esc(S.email)}</a></p>`:''}${S.dienThoai?`<p>Điện thoại: ${esc(S.dienThoai)}</p>`:''}`,null)));
  urls.push(['lien-he/',day,'0.6']);
  add('404.html',page({title:`Không tìm thấy trang | ${name}`,desc:homeDesc,path:'',img:defImg,noindex:true},ns('Không tìm thấy trang','<p><a href="/">Về trang chủ</a></p>',null)));
  const img=l=>arr(l).map(i=>`<image:image><image:loc>${esc(abs(i))}</image:loc></image:image>`).join('');
  add('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.map(([u,d,pr,im])=>`<url><loc>${esc(site+u)}</loc><lastmod>${d}</lastmod><priority>${pr}</priority>${img(im)}</url>`).join('\n')}\n</urlset>\n`);
  add('robots.txt',`User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${site}sitemap.xml\n`);
  const keep=new Set(P.map(p=>p.slug));
  const remove=existing.filter(x=>{const m=/^du-an\/([^/]+)\/index\.html$/.exec(x);return m&&!keep.has(m[1])});
  return {files,remove};
 }
 g.DPT_SEO={build};
 if(typeof module!=='undefined')module.exports={build};
})(typeof globalThis!=='undefined'?globalThis:this);
