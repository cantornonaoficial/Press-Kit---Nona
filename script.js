{
const disc=[["Nona na Praia II, ao vivo",2023,502],["Ao Vivo em Casa",2023,251],["Pagode do Nona",2026,229],["Uma Dose de Pagode",2024,225],["Nona na Praia III, ao vivo",2024,154],["Nona na Praia, audiovisual",2024,146],["Pagode do Nona 2",2023,82],["Uma Dose de Pagode II",2025,78],["Sem Parar",2025,12]];
document.getElementById('bars').innerHTML=disc.map((d,i)=>`<div class="bar"><p class="n">${d[0]} <small>${d[1]}</small></p><div class="tr"><div class="fl" style="width:${(d[2]/502*100).toFixed(1)}%;--dl:${(.2+i*.07).toFixed(2)}s"></div></div><p class="v">${d[2]} mil</p></div>`).join('');
const rel=[[2026,"Mesmo Sem Estar","Single"],[2026,"Pagode do Nona","Álbum"],[2026,"Nona na Praia IV (Ao Vivo)","Álbum"],[2026,"Uma Dose de Pagode 2","EP"],[2026,"Não Vou Atrás","Single"],[2026,"Ainda Existia Amor","Single"],[2024,"Uma Dose de Pagode","Álbum"],[2023,"Nona na Praia 2","Álbum"],[2023,"Nona em Casa (Ao Vivo)","Álbum"],[2022,"Pagode do Nona (Ao Vivo)","Álbum"]];
document.getElementById('rel').innerHTML=rel.map(r=>`<li><span>${r[0]}</span><b>${r[1]}</b><em>${r[2]}</em></li>`).join('');
const av=[["Pagode do Nona","Gravado em 2026 sob a Ponte Aracaju-Barra","1 mi+","views"],["Nona em Casa","Primeiro audiovisual, gravado na rua onde cresceu","800 mil+","views"],["Nona na Praia","Audiovisual lançado em 2024","220 mil+","views"],["Resenha do Brito","Gravado em São Paulo em 2024, com destaque para “Ainda Existia Amor”","100 mil+","views"]];
document.getElementById('avg').innerHTML=av.map((a,i)=>`<article class="avc rv" style="--dl:${(i*.1).toFixed(1)}s"><b>${a[2]} <small>${a[3]}</small></b><h3>${a[0]}</h3><p>${a[1]}</p></article>`).join('');

const hd=document.querySelector('header');
const onScroll=()=>hd.classList.toggle('solid',scrollY>40);
addEventListener('scroll',onScroll,{passive:true});onScroll();

const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const count=el=>{
  const n=parseFloat(el.dataset.n),u=el.dataset.u||'',dec=+(el.dataset.dec||0);
  const fmt=v=>v.toFixed(dec).replace('.',',')+u;
  if(reduce){el.textContent=fmt(n);return}
  const t0=performance.now(),dur=1400;
  const step=t=>{const p=Math.min(1,(t-t0)/dur),e=1-(1-p)**3;el.textContent=fmt(n*e);if(p<1)requestAnimationFrame(step)};
  requestAnimationFrame(step);
};
const io=new IntersectionObserver(es=>{for(const e of es){if(!e.isIntersecting)continue;const el=e.target;el.classList.add('in');el.querySelectorAll('[data-n]').forEach(count);io.unobserve(el)}},{threshold:.15,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
}
