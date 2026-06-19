/* LOGO landing — контент загружается из content/content.json (редактируется через /admin) */
const { useState, useEffect } = React;

/* ---------- иконки ---------- */
const Ico = {
  mold:(c="ico")=>(<svg className={c} viewBox="0 0 24 24"><path d="M4 8l8-4 8 4-8 4-8-4z"/><path d="M4 8v8l8 4 8-4V8M12 12v8"/></svg>),
  hull:(c="ico")=>(<svg className={c} viewBox="0 0 24 24"><path d="M3 11h18l-2.4 6.2a2 2 0 01-1.9 1.3H7.3a2 2 0 01-1.9-1.3L3 11z"/><path d="M12 11V4M12 4l5 2"/></svg>),
  tank:(c="ico")=>(<svg className={c} viewBox="0 0 24 24"><rect x="6" y="4" width="12" height="16" rx="6"/><path d="M6 9h12M6 15h12"/></svg>),
  pool:(c="ico")=>(<svg className={c} viewBox="0 0 24 24"><path d="M4 16c2 0 2-1.5 4-1.5S10 16 12 16s2-1.5 4-1.5S18 16 20 16"/><path d="M7 14V6a2 2 0 014 0M13 14V6a2 2 0 014 0"/></svg>),
  car:(c="ico")=>(<svg className={c} viewBox="0 0 24 24"><path d="M3 14l2-5a3 3 0 012.8-2h8.4A3 3 0 0119 9l2 5v4h-3M3 14v4h3M3 14h18"/><circle cx="7.5" cy="18" r="1.6"/><circle cx="16.5" cy="18" r="1.6"/></svg>),
  gutter:(c="ico")=>(<svg className={c} viewBox="0 0 24 24"><path d="M4 6v9a3 3 0 003 3h10M4 6h10M17 18l3-3-3-3"/></svg>),
  phone:(c="ico")=>(<svg className={c} viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L16 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/></svg>),
  mail:(c="ico")=>(<svg className={c} viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>),
  pin:(c="ico")=>(<svg className={c} viewBox="0 0 24 24"><path d="M12 21s7-6.3 7-11a7 7 0 10-14 0c0 4.7 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>),
  arrow:(c="arr")=>(<svg className={c} width="15" height="11" viewBox="0 0 15 11" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M1 5.5h12M9 1.5l4 4-4 4"/></svg>),
};

/* ---------- картинка из CMS (или плейсхолдер) ---------- */
function Pic({ src, alt = "", className = "", label = "Фото", contain = false }) {
  const cls = "pic " + className + (contain ? " pic--contain" : "") + (src ? "" : " pic--empty");
  return (
    <div className={cls}>
      {src ? <img src={src} alt={alt} loading="lazy"/> : <span>{label}</span>}
    </div>
  );
}

const NAV = [["Услуги","#services"],["Материал","#material"],["Производство","#process"],["Проекты","#projects"],["Контакты","#contact"]];

function Brand(){
  return (
    <a href="#top" className="brand">
      <span className="brand__mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.3" strokeLinecap="round">
          <path d="M17 7.5c-1.6-1.3-4-1.7-6-1-2.2.8-2.8 3-1 4 1.6.9 4.8.7 6.3 2 1.5 1.3.5 3.5-1.7 4.1-2.2.6-4.7.2-6.3-1"/>
        </svg>
      </span>
      <span className="brand__name">LOGO</span>
    </a>
  );
}

function Header({ onCta }){
  const [open, setOpen] = useState(false);
  return (
    <header className="hdr" id="top">
      <div className="wrap hdr__in">
        <Brand/>
        <nav className={"hdr__nav"+(open?" open":"")}>
          {NAV.map(([t,h])=>(<a key={t} href={h} onClick={()=>setOpen(false)}>{t}</a>))}
          <a href="#contact" className="nav__cta" onClick={(e)=>{e.preventDefault();setOpen(false);onCta();}}>Оставить заявку</a>
        </nav>
        <a href="#contact" className="btn btn-pri hdr__cta" onClick={(e)=>{e.preventDefault();onCta();}}>Оставить заявку {Ico.arrow()}</a>
        <button className={"burger"+(open?" on":"")} onClick={()=>setOpen(o=>!o)} aria-label="Меню"><span></span><span></span><span></span></button>
      </div>
    </header>
  );
}

function Clock(){
  const [t,setT] = useState("--:--:--");
  useEffect(()=>{
    const f=()=>{const d=new Date();const g=new Date(d.getTime()+d.getTimezoneOffset()*60000+3*3600000);
      const p=n=>String(n).padStart(2,"0");setT(`${p(g.getHours())}:${p(g.getMinutes())}:${p(g.getSeconds())}`);};
    f();const id=setInterval(f,1000);return()=>clearInterval(id);
  },[]);
  return <span className="clock">{t}</span>;
}

function Hero({ c, team, onCta }){
  const [idx,setIdx] = useState(0);
  const max = Math.max(0, team.length-1);
  const next = ()=> setIdx(i=> i>=max-1 ? 0 : i+1);
  return (
    <section className="hero">
      <div className="hero__blobs" aria-hidden="true">
        <span className="b1"></span><span className="b2"></span><span className="b3"></span>
        <span className="b4"></span><span className="b5"></span>
      </div>
      <div className="wrap hero__grid">
        <p className="hero__intro il">{c.introLeft}</p>
        <p className="hero__intro ir">{c.introRight}</p>

        <h1 className="hero__headline">
          {c.headline.map((ln,i)=>(
            <span key={i} className={"ln"+(i===2?" hl-1":"")+(i===3?" hl-2":"")}>{ln}</span>
          ))}
        </h1>

        <div className="hero__product">
          <span className="glow"></span>
          <Pic src={c.productImage} alt="Изделие из стеклопластика" contain label="Фото изделия"/>
        </div>

        <div className="hero__team">
          <div className="team__track" style={{transform:`translateX(calc(${-idx} * (clamp(220px,80%,290px) + 14px)))`}}>
            {team.map((m,i)=>(
              <div className="tcard" key={i}>
                <Pic src={m.photo} alt={m.name} label="Фото"/>
                <div className="tcard__scrim"></div>
                {i===0 && team.length>1 && (
                  <button className="next-btn" onClick={next}>Далее
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M9 6l6 6-6 6"/></svg>
                  </button>
                )}
                <div className="tcard__name"><b>{m.name}</b><span>{m.role}</span></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="hero__meta">
        <div className="wrap hero__meta-in">
          <div className="mcell"><span className="k">{c.meta1Title}</span><span className="v">{c.meta1Value}</span></div>
          <div className="mcell"><span className="k">{c.meta2Title}</span><span className="v"><Clock/> GMT+3</span></div>
          <div className="mcell right"><span className="k">{c.meta3Title}</span><span className="v">{c.meta3Value}</span></div>
        </div>
      </div>
    </section>
  );
}

function Stats({ items }){
  return (
    <section className="stats">
      <div className="wrap stats__grid">
        {items.map((s,i)=>(<div className="stat" key={i}><b>{s.value}</b><span>{s.label}</span></div>))}
      </div>
    </section>
  );
}

function Services({ c, onCta }){
  return (
    <section className="sec" id="services">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">Что мы делаем</span>
          <h2>{c.title}</h2>
          <p>{c.lead}</p>
        </div>
        <div className="serv__grid">
          {c.cards.map((card,i)=>(
            <article className={"scard c"+(i%6+1)} key={i}>
              <div className="scard__top">
                <span className="scard__num">{String(i+1).padStart(2,"0")}</span>
                <span>{(Ico[card.icon]||Ico.mold)("ico ico-lg")}</span>
              </div>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              <div className="scard__tags">{(card.tags||[]).map(x=><span className="tag" key={x}>{x}</span>)}</div>
              <button className="scard__link" onClick={onCta}>Запросить расчёт {Ico.arrow()}</button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Material({ c }){
  return (
    <section className="sec mat" id="material">
      <div className="wrap mat__grid">
        <div>
          <span className="eyebrow">Материал</span>
          <h2 style={{fontSize:"clamp(30px,4vw,52px)",marginTop:"16px"}}>{c.title}</h2>
          <p className="mat__lead">{c.lead}</p>
          <ul className="mat__list">
            {c.bullets.map((b,i)=>(<li key={i}><span className="mat__bullet"></span>{b}</li>))}
          </ul>
        </div>
        <div className="mat__right">
          <Pic src={c.photo} className="mat__ph" alt="Структура материала" label="Фото · структура волокна"/>
          <div className="mat__stats">
            {c.stats.map((p,i)=>(
              <div className="mat__stat" key={i}><div className="n">{p.value}<i>{p.unit}</i></div><div className="l">{p.label}</div></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Process({ c }){
  return (
    <section className="sec" id="process">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">Как мы работаем</span>
          <h2>{c.title}</h2>
        </div>
        <div className="proc__grid">
          {c.steps.map((s,i)=>(
            <div className="pstep" key={i}>
              <span className="pstep__num">{String(i+1).padStart(2,"0")}</span>
              <span className="pstep__line"></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects({ c }){
  return (
    <section className="sec proj" id="projects">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">Проекты</span>
          <h2>{c.title}</h2>
          <p>{c.lead}</p>
        </div>
        <div className="proj__grid">
          {c.items.map((p,i)=>(
            <div className={"pcard"+(p.big?" big":"")} key={i}>
              <Pic src={p.photo} alt={p.title} label="Фото проекта"/>
              <div className="pcard__cap"><b>{p.title}</b><span>{p.category}</span></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA({ c, contacts }){
  const [form,setForm] = useState({name:"",phone:"",task:""});
  const [sent,setSent] = useState(false);
  const set = k => e => setForm(f=>({...f,[k]:e.target.value}));
  const submit = e => {
    e.preventDefault();
    if(!form.name||!form.phone) return;
    // Netlify Forms: заявка придёт в панель Netlify (Forms) и на почту, если настроить уведомления
    fetch("/",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},
      body:new URLSearchParams({"form-name":"quote",name:form.name,phone:form.phone,task:form.task}).toString()
    }).catch(()=>{});
    setSent(true);
  };
  return (
    <section className="sec" id="contact">
      <div className="wrap cta__grid">
        <div className="cta__card" id="quote">
          <span className="eyebrow">Заявка</span>
          <h2>{c.title}</h2>
          <p className="sub">{c.sub}</p>
          {!sent ? (
            <form className="frm" onSubmit={submit}>
              <label className="frm__field"><span>Имя</span>
                <input value={form.name} onChange={set("name")} placeholder="Как к вам обращаться" required/></label>
              <label className="frm__field"><span>Телефон</span>
                <input value={form.phone} onChange={set("phone")} placeholder="+7 ___ ___ __ __" required/></label>
              <label className="frm__field full"><span>Задача <i>(необязательно)</i></span>
                <textarea value={form.task} onChange={set("task")} rows="3" placeholder="Что нужно изготовить или отремонтировать"></textarea></label>
              <button type="submit" className="btn btn-pri frm__submit">Отправить заявку {Ico.arrow()}</button>
              <p className="frm__note">Нажимая кнопку, вы соглашаетесь на обработку данных.</p>
            </form>
          ) : (
            <div className="frm__done">
              <div className="frm__check"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12l5 5L20 6"/></svg></div>
              <h3>Заявка отправлена</h3>
              <p>Спасибо, {form.name||"коллега"}! Свяжемся с вами по номеру {form.phone}.</p>
              <button className="btn btn-out" onClick={()=>{setSent(false);setForm({name:"",phone:"",task:""});}}>Отправить ещё одну</button>
            </div>
          )}
        </div>
        <div className="cta__info">
          <div className="iblock">
            <span className="lbl">Контакты</span>
            <ul className="ilist">
              <li>{Ico.phone("ico")}<a href={"tel:"+contacts.phone.replace(/[^+\d]/g,"")}>{contacts.phone}</a></li>
              <li>{Ico.mail("ico")}<a href={"mailto:"+contacts.email}>{contacts.email}</a></li>
              <li>{Ico.pin("ico")}<span>{contacts.address}</span></li>
            </ul>
          </div>
          <div className="iblock">
            <span className="lbl">Часы работы</span>
            <ul className="ihours">
              {contacts.hours.map((h,i)=>(<li key={i}><span>{h.days}</span><b>{h.time}</b></li>))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({ c, contacts }){
  const cols = [
    ["Услуги",["Формовка изделий","Ремонт катеров","Септики и ёмкости","Ванны и бассейны"]],
    ["Компания",["О производстве","Материал","Проекты","Контакты"]],
  ];
  return (
    <footer className="ftr">
      <div className="wrap ftr__top">
        <div className="ftr__brand">
          <span className="ftr__name">LOGO</span>
          <p>{c.about}</p>
        </div>
        {cols.map(([t,items])=>(
          <div className="ftr__col" key={t}>
            <h4>{t}</h4>
            {items.map(i=><a key={i} href="#services">{i}</a>)}
          </div>
        ))}
        <div className="ftr__col">
          <h4>Связь</h4>
          <a href={"tel:"+contacts.phone.replace(/[^+\d]/g,"")}>{contacts.phone}</a>
          <a href={"mailto:"+contacts.email}>{contacts.email}</a>
          <span>{contacts.address}</span>
        </div>
      </div>
      <div className="wrap ftr__bot">
        <span>© {new Date().getFullYear()} LOGO. Все права защищены.</span>
        <span className="mono">GRP · COMPOSITE FABRICATION</span>
      </div>
    </footer>
  );
}

function App({ content }){
  const goQuote = ()=>{
    const el = document.getElementById("quote");
    if(el) window.scrollTo({top: el.getBoundingClientRect().top+window.scrollY-90, behavior:"smooth"});
  };
  return (
    <div className="app">
      <Header onCta={goQuote}/>
      <main>
        <Hero c={content.hero} team={content.team} onCta={goQuote}/>
        <Stats items={content.stats}/>
        <Services c={content.services} onCta={goQuote}/>
        <Material c={content.material}/>
        <Process c={content.process}/>
        <Projects c={content.projects}/>
        <CTA c={content.cta} contacts={content.contacts}/>
      </main>
      <Footer c={content.footer} contacts={content.contacts}/>
    </div>
  );
}

/* загрузка контента: content.json → fallback на встроенную копию (для локального просмотра без сервера) */
fetch("content/content.json", {cache:"no-cache"})
  .then(r => { if(!r.ok) throw 0; return r.json(); })
  .catch(() => (typeof __DEFAULT_CONTENT !== "undefined" ? __DEFAULT_CONTENT : null))
  .then(content => {
    if(!content) return;
    ReactDOM.createRoot(document.getElementById("root")).render(<App content={content}/>);
  });
