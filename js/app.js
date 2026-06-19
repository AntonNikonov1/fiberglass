/* fallback-контент для локального просмотра (файл без сервера) */
const __DEFAULT_CONTENT = {"hero": {"introLeft": "От проектирования до готового изделия — полный цикл работ из стеклопластика для промышленности и транспорта.", "introRight": "Подберём специалиста и технологию под вашу задачу — от матрицы до серии.", "headline": ["Прочнее", "стали,", "легче", "пластика"], "productImage": "", "meta1Title": "Лучшее производство", "meta1Value": "2025", "meta2Title": "Москва, Россия", "meta3Title": "Передовые композитные", "meta3Value": "технологии"}, "team": [{"name": "Андрей Котов", "role": "Гл. технолог", "photo": ""}, {"name": "Мария Лернер", "role": "Конструктор", "photo": ""}, {"name": "Игорь Дёмин", "role": "Мастер цеха", "photo": ""}, {"name": "Олег Привалов", "role": "Ламинировщик", "photo": ""}], "stats": [{"value": "15", "label": "лет на рынке"}, {"value": "1 200+", "label": "изделий в год"}, {"value": "25+", "label": "лет срок службы"}, {"value": "300+", "label": "клиентов B2B"}], "services": {"title": "Работы из стеклопластика", "lead": "Полный цикл — от проектирования и изготовления матрицы до готового изделия и монтажа.", "cards": [{"icon": "mold", "title": "Формовка изделий", "text": "Изготовление изделий любой геометрии по чертежу или образцу — от единичных до серий.", "tags": ["матрица", "RTM", "контактное"]}, {"icon": "hull", "title": "Ремонт катеров и лодок", "text": "Восстановление корпусов, килей и палуб, ремонт пробоин, гелькоут и покраска.", "tags": ["корпус", "гелькоут", "ламинат"]}, {"icon": "tank", "title": "Септики и ёмкости", "text": "Герметичные баки, септики и резервуары для воды, химии и топлива.", "tags": ["до 50 м³", "химстойкость"]}, {"icon": "pool", "title": "Ванны и бассейны", "text": "Чаши бассейнов, купели и ванны цельной формовки без швов и протечек.", "tags": ["бесшовно", "гладкая поверхность"]}, {"icon": "car", "title": "Кузовные детали", "text": "Обвесы, капоты, спойлеры и элементы кузова из стеклопластика и карбона.", "tags": ["тюнинг", "спецтехника"]}, {"icon": "gutter", "title": "Водостоки и желоба", "text": "Лотки, желоба и водоотводные системы стойкие к коррозии и УФ.", "tags": ["профиль", "монтаж"]}]}, "material": {"title": "Почему стеклопластик", "lead": "Стеклопластик (GRP) — композит из стекловолокна и полимерной смолы. Сочетает прочность металла с лёгкостью пластика и не требует обслуживания.", "bullets": ["Не ржавеет, не гниёт, инертен к химии", "В 4 раза легче стали при равной прочности", "Любая форма и цвет, гладкая поверхность", "Диэлектрик, не требует заземления"], "photo": "", "stats": [{"value": "1.9", "unit": "г/см³", "label": "плотность"}, {"value": "1200", "unit": "МПа", "label": "предел прочности"}, {"value": "−60…+120", "unit": "°C", "label": "рабочий диапазон"}, {"value": "0", "unit": "%", "label": "коррозия"}]}, "process": {"title": "Производственный цикл", "steps": [{"title": "Заявка и замер", "text": "Обсуждаем задачу, выезжаем на замер, изучаем образец или чертёж."}, {"title": "Проект и матрица", "text": "Проектируем изделие и изготавливаем матрицу под вашу геометрию."}, {"title": "Формовка", "text": "Выкладываем ламинат, контролируем толщину и качество поверхности."}, {"title": "Контроль и монтаж", "text": "Проверяем геометрию и герметичность, доставляем и монтируем."}]}, "projects": {"title": "Изделия в деле", "lead": "Примеры наших работ — от корпусов катеров до инфраструктурных изделий.", "items": [{"title": "Корпус катера 7.2 м", "category": "Судостроение", "photo": "", "big": true}, {"title": "Септик 12 м³", "category": "Ёмкости", "photo": "", "big": false}, {"title": "Чаша бассейна", "category": "Бассейны", "photo": "", "big": false}, {"title": "Обтекатель спецтехники", "category": "Кузов", "photo": "", "big": false}, {"title": "Водосточный лоток", "category": "Инфраструктура", "photo": "", "big": false}]}, "cta": {"title": "Рассчитаем ваше изделие", "sub": "Оставьте контакт — перезвоним в течение рабочего дня, обсудим задачу и сроки."}, "contacts": {"phone": "+7 495 000-00-00", "email": "info@logo.ru", "address": "г. Москва, ул. Промышленная, 14, стр. 3", "hours": [{"days": "Пн — Пт", "time": "8:00 — 18:00"}, {"days": "Суббота", "time": "9:00 — 14:00"}, {"days": "Воскресенье", "time": "выходной"}]}, "footer": {"about": "Изделия из стеклопластика для промышленности и транспорта. Производство полного цикла."}};

/* LOGO landing — контент загружается из content/content.json (редактируется через /admin) */
const {
  useState,
  useEffect
} = React;

/* ---------- иконки ---------- */
const Ico = {
  mold: (c = "ico") => /*#__PURE__*/React.createElement("svg", {
    className: c,
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 8l8-4 8 4-8 4-8-4z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 8v8l8 4 8-4V8M12 12v8"
  })),
  hull: (c = "ico") => /*#__PURE__*/React.createElement("svg", {
    className: c,
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 11h18l-2.4 6.2a2 2 0 01-1.9 1.3H7.3a2 2 0 01-1.9-1.3L3 11z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 11V4M12 4l5 2"
  })),
  tank: (c = "ico") => /*#__PURE__*/React.createElement("svg", {
    className: c,
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "6",
    y: "4",
    width: "12",
    height: "16",
    rx: "6"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M6 9h12M6 15h12"
  })),
  pool: (c = "ico") => /*#__PURE__*/React.createElement("svg", {
    className: c,
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 16c2 0 2-1.5 4-1.5S10 16 12 16s2-1.5 4-1.5S18 16 20 16"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7 14V6a2 2 0 014 0M13 14V6a2 2 0 014 0"
  })),
  car: (c = "ico") => /*#__PURE__*/React.createElement("svg", {
    className: c,
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 14l2-5a3 3 0 012.8-2h8.4A3 3 0 0119 9l2 5v4h-3M3 14v4h3M3 14h18"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "7.5",
    cy: "18",
    r: "1.6"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "16.5",
    cy: "18",
    r: "1.6"
  })),
  gutter: (c = "ico") => /*#__PURE__*/React.createElement("svg", {
    className: c,
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 6v9a3 3 0 003 3h10M4 6h10M17 18l3-3-3-3"
  })),
  phone: (c = "ico") => /*#__PURE__*/React.createElement("svg", {
    className: c,
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L16 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"
  })),
  mail: (c = "ico") => /*#__PURE__*/React.createElement("svg", {
    className: c,
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "5",
    width: "18",
    height: "14",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 7l9 6 9-6"
  })),
  pin: (c = "ico") => /*#__PURE__*/React.createElement("svg", {
    className: c,
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 21s7-6.3 7-11a7 7 0 10-14 0c0 4.7 7 11 7 11z"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "10",
    r: "2.6"
  })),
  arrow: (c = "arr") => /*#__PURE__*/React.createElement("svg", {
    className: c,
    width: "15",
    height: "11",
    viewBox: "0 0 15 11",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.6"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M1 5.5h12M9 1.5l4 4-4 4"
  }))
};

/* ---------- картинка из CMS (или плейсхолдер) ---------- */
function Pic({
  src,
  alt = "",
  className = "",
  label = "Фото",
  contain = false
}) {
  const cls = "pic " + className + (contain ? " pic--contain" : "") + (src ? "" : " pic--empty");
  return /*#__PURE__*/React.createElement("div", {
    className: cls
  }, src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    loading: "lazy"
  }) : /*#__PURE__*/React.createElement("span", null, label));
}
const NAV = [["Услуги", "#services"], ["Материал", "#material"], ["Производство", "#process"], ["Проекты", "#projects"], ["Контакты", "#contact"]];
function Brand() {
  return /*#__PURE__*/React.createElement("a", {
    href: "#top",
    className: "brand"
  }, /*#__PURE__*/React.createElement("span", {
    className: "brand__mark",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#ffffff",
    strokeWidth: "2.3",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M17 7.5c-1.6-1.3-4-1.7-6-1-2.2.8-2.8 3-1 4 1.6.9 4.8.7 6.3 2 1.5 1.3.5 3.5-1.7 4.1-2.2.6-4.7.2-6.3-1"
  }))), /*#__PURE__*/React.createElement("span", {
    className: "brand__name"
  }, "LOGO"));
}
function Header({
  onCta
}) {
  const [open, setOpen] = useState(false);
  return /*#__PURE__*/React.createElement("header", {
    className: "hdr",
    id: "top"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap hdr__in"
  }, /*#__PURE__*/React.createElement(Brand, null), /*#__PURE__*/React.createElement("nav", {
    className: "hdr__nav" + (open ? " open" : "")
  }, NAV.map(([t, h]) => /*#__PURE__*/React.createElement("a", {
    key: t,
    href: h,
    onClick: () => setOpen(false)
  }, t)), /*#__PURE__*/React.createElement("a", {
    href: "#contact",
    className: "nav__cta",
    onClick: e => {
      e.preventDefault();
      setOpen(false);
      onCta();
    }
  }, "\u041E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0443")), /*#__PURE__*/React.createElement("a", {
    href: "#contact",
    className: "btn btn-pri hdr__cta",
    onClick: e => {
      e.preventDefault();
      onCta();
    }
  }, "\u041E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0443 ", Ico.arrow()), /*#__PURE__*/React.createElement("button", {
    className: "burger" + (open ? " on" : ""),
    onClick: () => setOpen(o => !o),
    "aria-label": "\u041C\u0435\u043D\u044E"
  }, /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null))));
}
function Clock() {
  const [t, setT] = useState("--:--:--");
  useEffect(() => {
    const f = () => {
      const d = new Date();
      const g = new Date(d.getTime() + d.getTimezoneOffset() * 60000 + 3 * 3600000);
      const p = n => String(n).padStart(2, "0");
      setT(`${p(g.getHours())}:${p(g.getMinutes())}:${p(g.getSeconds())}`);
    };
    f();
    const id = setInterval(f, 1000);
    return () => clearInterval(id);
  }, []);
  return /*#__PURE__*/React.createElement("span", {
    className: "clock"
  }, t);
}
function Hero({
  c,
  team,
  onCta
}) {
  const [idx, setIdx] = useState(0);
  const max = Math.max(0, team.length - 1);
  const next = () => setIdx(i => i >= max - 1 ? 0 : i + 1);
  return /*#__PURE__*/React.createElement("section", {
    className: "hero"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero__blobs",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("span", {
    className: "b1"
  }), /*#__PURE__*/React.createElement("span", {
    className: "b2"
  }), /*#__PURE__*/React.createElement("span", {
    className: "b3"
  }), /*#__PURE__*/React.createElement("span", {
    className: "b4"
  }), /*#__PURE__*/React.createElement("span", {
    className: "b5"
  })), /*#__PURE__*/React.createElement("div", {
    className: "wrap hero__grid"
  }, /*#__PURE__*/React.createElement("p", {
    className: "hero__intro il"
  }, c.introLeft), /*#__PURE__*/React.createElement("p", {
    className: "hero__intro ir"
  }, c.introRight), /*#__PURE__*/React.createElement("h1", {
    className: "hero__headline"
  }, c.headline.map((ln, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    className: "ln" + (i === 2 ? " hl-1" : "") + (i === 3 ? " hl-2" : "")
  }, ln))), /*#__PURE__*/React.createElement("div", {
    className: "hero__product"
  }, /*#__PURE__*/React.createElement("span", {
    className: "glow"
  }), /*#__PURE__*/React.createElement(Pic, {
    src: c.productImage,
    alt: "\u0418\u0437\u0434\u0435\u043B\u0438\u0435 \u0438\u0437 \u0441\u0442\u0435\u043A\u043B\u043E\u043F\u043B\u0430\u0441\u0442\u0438\u043A\u0430",
    contain: true,
    label: "\u0424\u043E\u0442\u043E \u0438\u0437\u0434\u0435\u043B\u0438\u044F"
  })), /*#__PURE__*/React.createElement("div", {
    className: "hero__team"
  }, /*#__PURE__*/React.createElement("div", {
    className: "team__track",
    style: {
      transform: `translateX(calc(${-idx} * (clamp(220px,80%,290px) + 14px)))`
    }
  }, team.map((m, i) => /*#__PURE__*/React.createElement("div", {
    className: "tcard",
    key: i
  }, /*#__PURE__*/React.createElement(Pic, {
    src: m.photo,
    alt: m.name,
    label: "\u0424\u043E\u0442\u043E"
  }), /*#__PURE__*/React.createElement("div", {
    className: "tcard__scrim"
  }), i === 0 && team.length > 1 && /*#__PURE__*/React.createElement("button", {
    className: "next-btn",
    onClick: next
  }, "\u0414\u0430\u043B\u0435\u0435", /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.4",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M9 6l6 6-6 6"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "tcard__name"
  }, /*#__PURE__*/React.createElement("b", null, m.name), /*#__PURE__*/React.createElement("span", null, m.role))))))), /*#__PURE__*/React.createElement("div", {
    className: "hero__meta"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap hero__meta-in"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mcell"
  }, /*#__PURE__*/React.createElement("span", {
    className: "k"
  }, c.meta1Title), /*#__PURE__*/React.createElement("span", {
    className: "v"
  }, c.meta1Value)), /*#__PURE__*/React.createElement("div", {
    className: "mcell"
  }, /*#__PURE__*/React.createElement("span", {
    className: "k"
  }, c.meta2Title), /*#__PURE__*/React.createElement("span", {
    className: "v"
  }, /*#__PURE__*/React.createElement(Clock, null), " GMT+3")), /*#__PURE__*/React.createElement("div", {
    className: "mcell right"
  }, /*#__PURE__*/React.createElement("span", {
    className: "k"
  }, c.meta3Title), /*#__PURE__*/React.createElement("span", {
    className: "v"
  }, c.meta3Value)))));
}
function Stats({
  items
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "stats"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap stats__grid"
  }, items.map((s, i) => /*#__PURE__*/React.createElement("div", {
    className: "stat",
    key: i
  }, /*#__PURE__*/React.createElement("b", null, s.value), /*#__PURE__*/React.createElement("span", null, s.label)))));
}
function Services({
  c,
  onCta
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "sec",
    id: "services"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "\u0427\u0442\u043E \u043C\u044B \u0434\u0435\u043B\u0430\u0435\u043C"), /*#__PURE__*/React.createElement("h2", null, c.title), /*#__PURE__*/React.createElement("p", null, c.lead)), /*#__PURE__*/React.createElement("div", {
    className: "serv__grid"
  }, c.cards.map((card, i) => /*#__PURE__*/React.createElement("article", {
    className: "scard c" + (i % 6 + 1),
    key: i
  }, /*#__PURE__*/React.createElement("div", {
    className: "scard__top"
  }, /*#__PURE__*/React.createElement("span", {
    className: "scard__num"
  }, String(i + 1).padStart(2, "0")), /*#__PURE__*/React.createElement("span", null, (Ico[card.icon] || Ico.mold)("ico ico-lg"))), /*#__PURE__*/React.createElement("h3", null, card.title), /*#__PURE__*/React.createElement("p", null, card.text), /*#__PURE__*/React.createElement("div", {
    className: "scard__tags"
  }, (card.tags || []).map(x => /*#__PURE__*/React.createElement("span", {
    className: "tag",
    key: x
  }, x))), /*#__PURE__*/React.createElement("button", {
    className: "scard__link",
    onClick: onCta
  }, "\u0417\u0430\u043F\u0440\u043E\u0441\u0438\u0442\u044C \u0440\u0430\u0441\u0447\u0451\u0442 ", Ico.arrow()))))));
}
function Material({
  c
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "sec mat",
    id: "material"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap mat__grid"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: "clamp(30px,4vw,52px)",
      marginTop: "16px"
    }
  }, c.title), /*#__PURE__*/React.createElement("p", {
    className: "mat__lead"
  }, c.lead), /*#__PURE__*/React.createElement("ul", {
    className: "mat__list"
  }, c.bullets.map((b, i) => /*#__PURE__*/React.createElement("li", {
    key: i
  }, /*#__PURE__*/React.createElement("span", {
    className: "mat__bullet"
  }), b)))), /*#__PURE__*/React.createElement("div", {
    className: "mat__right"
  }, /*#__PURE__*/React.createElement(Pic, {
    src: c.photo,
    className: "mat__ph",
    alt: "\u0421\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u0430",
    label: "\u0424\u043E\u0442\u043E \xB7 \u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430 \u0432\u043E\u043B\u043E\u043A\u043D\u0430"
  }), /*#__PURE__*/React.createElement("div", {
    className: "mat__stats"
  }, c.stats.map((p, i) => /*#__PURE__*/React.createElement("div", {
    className: "mat__stat",
    key: i
  }, /*#__PURE__*/React.createElement("div", {
    className: "n"
  }, p.value, /*#__PURE__*/React.createElement("i", null, p.unit)), /*#__PURE__*/React.createElement("div", {
    className: "l"
  }, p.label)))))));
}
function Process({
  c
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "sec",
    id: "process"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "\u041A\u0430\u043A \u043C\u044B \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u043C"), /*#__PURE__*/React.createElement("h2", null, c.title)), /*#__PURE__*/React.createElement("div", {
    className: "proc__grid"
  }, c.steps.map((s, i) => /*#__PURE__*/React.createElement("div", {
    className: "pstep",
    key: i
  }, /*#__PURE__*/React.createElement("span", {
    className: "pstep__num"
  }, String(i + 1).padStart(2, "0")), /*#__PURE__*/React.createElement("span", {
    className: "pstep__line"
  }), /*#__PURE__*/React.createElement("h3", null, s.title), /*#__PURE__*/React.createElement("p", null, s.text))))));
}
function Projects({
  c
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "sec proj",
    id: "projects"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "\u041F\u0440\u043E\u0435\u043A\u0442\u044B"), /*#__PURE__*/React.createElement("h2", null, c.title), /*#__PURE__*/React.createElement("p", null, c.lead)), /*#__PURE__*/React.createElement("div", {
    className: "proj__grid"
  }, c.items.map((p, i) => /*#__PURE__*/React.createElement("div", {
    className: "pcard" + (p.big ? " big" : ""),
    key: i
  }, /*#__PURE__*/React.createElement(Pic, {
    src: p.photo,
    alt: p.title,
    label: "\u0424\u043E\u0442\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0430"
  }), /*#__PURE__*/React.createElement("div", {
    className: "pcard__cap"
  }, /*#__PURE__*/React.createElement("b", null, p.title), /*#__PURE__*/React.createElement("span", null, p.category)))))));
}
function CTA({
  c,
  contacts
}) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    task: ""
  });
  const [sent, setSent] = useState(false);
  const set = k => e => setForm(f => ({
    ...f,
    [k]: e.target.value
  }));
  const submit = e => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    // Netlify Forms: заявка придёт в панель Netlify (Forms) и на почту, если настроить уведомления
    fetch("/", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: new URLSearchParams({
        "form-name": "quote",
        name: form.name,
        phone: form.phone,
        task: form.task
      }).toString()
    }).catch(() => {});
    setSent(true);
  };
  return /*#__PURE__*/React.createElement("section", {
    className: "sec",
    id: "contact"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap cta__grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cta__card",
    id: "quote"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "\u0417\u0430\u044F\u0432\u043A\u0430"), /*#__PURE__*/React.createElement("h2", null, c.title), /*#__PURE__*/React.createElement("p", {
    className: "sub"
  }, c.sub), !sent ? /*#__PURE__*/React.createElement("form", {
    className: "frm",
    onSubmit: submit
  }, /*#__PURE__*/React.createElement("label", {
    className: "frm__field"
  }, /*#__PURE__*/React.createElement("span", null, "\u0418\u043C\u044F"), /*#__PURE__*/React.createElement("input", {
    value: form.name,
    onChange: set("name"),
    placeholder: "\u041A\u0430\u043A \u043A \u0432\u0430\u043C \u043E\u0431\u0440\u0430\u0449\u0430\u0442\u044C\u0441\u044F",
    required: true
  })), /*#__PURE__*/React.createElement("label", {
    className: "frm__field"
  }, /*#__PURE__*/React.createElement("span", null, "\u0422\u0435\u043B\u0435\u0444\u043E\u043D"), /*#__PURE__*/React.createElement("input", {
    value: form.phone,
    onChange: set("phone"),
    placeholder: "+7 ___ ___ __ __",
    required: true
  })), /*#__PURE__*/React.createElement("label", {
    className: "frm__field full"
  }, /*#__PURE__*/React.createElement("span", null, "\u0417\u0430\u0434\u0430\u0447\u0430 ", /*#__PURE__*/React.createElement("i", null, "(\u043D\u0435\u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E)")), /*#__PURE__*/React.createElement("textarea", {
    value: form.task,
    onChange: set("task"),
    rows: "3",
    placeholder: "\u0427\u0442\u043E \u043D\u0443\u0436\u043D\u043E \u0438\u0437\u0433\u043E\u0442\u043E\u0432\u0438\u0442\u044C \u0438\u043B\u0438 \u043E\u0442\u0440\u0435\u043C\u043E\u043D\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C"
  })), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "btn btn-pri frm__submit"
  }, "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0443 ", Ico.arrow()), /*#__PURE__*/React.createElement("p", {
    className: "frm__note"
  }, "\u041D\u0430\u0436\u0438\u043C\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0443, \u0432\u044B \u0441\u043E\u0433\u043B\u0430\u0448\u0430\u0435\u0442\u0435\u0441\u044C \u043D\u0430 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0443 \u0434\u0430\u043D\u043D\u044B\u0445.")) : /*#__PURE__*/React.createElement("div", {
    className: "frm__done"
  }, /*#__PURE__*/React.createElement("div", {
    className: "frm__check"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    width: "26",
    height: "26",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 12l5 5L20 6"
  }))), /*#__PURE__*/React.createElement("h3", null, "\u0417\u0430\u044F\u0432\u043A\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430"), /*#__PURE__*/React.createElement("p", null, "\u0421\u043F\u0430\u0441\u0438\u0431\u043E, ", form.name || "коллега", "! \u0421\u0432\u044F\u0436\u0435\u043C\u0441\u044F \u0441 \u0432\u0430\u043C\u0438 \u043F\u043E \u043D\u043E\u043C\u0435\u0440\u0443 ", form.phone, "."), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-out",
    onClick: () => {
      setSent(false);
      setForm({
        name: "",
        phone: "",
        task: ""
      });
    }
  }, "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0435\u0449\u0451 \u043E\u0434\u043D\u0443"))), /*#__PURE__*/React.createElement("div", {
    className: "cta__info"
  }, /*#__PURE__*/React.createElement("div", {
    className: "iblock"
  }, /*#__PURE__*/React.createElement("span", {
    className: "lbl"
  }, "\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B"), /*#__PURE__*/React.createElement("ul", {
    className: "ilist"
  }, /*#__PURE__*/React.createElement("li", null, Ico.phone("ico"), /*#__PURE__*/React.createElement("a", {
    href: "tel:" + contacts.phone.replace(/[^+\d]/g, "")
  }, contacts.phone)), /*#__PURE__*/React.createElement("li", null, Ico.mail("ico"), /*#__PURE__*/React.createElement("a", {
    href: "mailto:" + contacts.email
  }, contacts.email)), /*#__PURE__*/React.createElement("li", null, Ico.pin("ico"), /*#__PURE__*/React.createElement("span", null, contacts.address)))), /*#__PURE__*/React.createElement("div", {
    className: "iblock"
  }, /*#__PURE__*/React.createElement("span", {
    className: "lbl"
  }, "\u0427\u0430\u0441\u044B \u0440\u0430\u0431\u043E\u0442\u044B"), /*#__PURE__*/React.createElement("ul", {
    className: "ihours"
  }, contacts.hours.map((h, i) => /*#__PURE__*/React.createElement("li", {
    key: i
  }, /*#__PURE__*/React.createElement("span", null, h.days), /*#__PURE__*/React.createElement("b", null, h.time))))))));
}
function Footer({
  c,
  contacts
}) {
  const cols = [["Услуги", ["Формовка изделий", "Ремонт катеров", "Септики и ёмкости", "Ванны и бассейны"]], ["Компания", ["О производстве", "Материал", "Проекты", "Контакты"]]];
  return /*#__PURE__*/React.createElement("footer", {
    className: "ftr"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap ftr__top"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ftr__brand"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ftr__name"
  }, "LOGO"), /*#__PURE__*/React.createElement("p", null, c.about)), cols.map(([t, items]) => /*#__PURE__*/React.createElement("div", {
    className: "ftr__col",
    key: t
  }, /*#__PURE__*/React.createElement("h4", null, t), items.map(i => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: "#services"
  }, i)))), /*#__PURE__*/React.createElement("div", {
    className: "ftr__col"
  }, /*#__PURE__*/React.createElement("h4", null, "\u0421\u0432\u044F\u0437\u044C"), /*#__PURE__*/React.createElement("a", {
    href: "tel:" + contacts.phone.replace(/[^+\d]/g, "")
  }, contacts.phone), /*#__PURE__*/React.createElement("a", {
    href: "mailto:" + contacts.email
  }, contacts.email), /*#__PURE__*/React.createElement("span", null, contacts.address))), /*#__PURE__*/React.createElement("div", {
    className: "wrap ftr__bot"
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 ", new Date().getFullYear(), " LOGO. \u0412\u0441\u0435 \u043F\u0440\u0430\u0432\u0430 \u0437\u0430\u0449\u0438\u0449\u0435\u043D\u044B."), /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "GRP \xB7 COMPOSITE FABRICATION")));
}
function App({
  content
}) {
  const goQuote = () => {
    const el = document.getElementById("quote");
    if (el) window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 90,
      behavior: "smooth"
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "app"
  }, /*#__PURE__*/React.createElement(Header, {
    onCta: goQuote
  }), /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement(Hero, {
    c: content.hero,
    team: content.team,
    onCta: goQuote
  }), /*#__PURE__*/React.createElement(Stats, {
    items: content.stats
  }), /*#__PURE__*/React.createElement(Services, {
    c: content.services,
    onCta: goQuote
  }), /*#__PURE__*/React.createElement(Material, {
    c: content.material
  }), /*#__PURE__*/React.createElement(Process, {
    c: content.process
  }), /*#__PURE__*/React.createElement(Projects, {
    c: content.projects
  }), /*#__PURE__*/React.createElement(CTA, {
    c: content.cta,
    contacts: content.contacts
  })), /*#__PURE__*/React.createElement(Footer, {
    c: content.footer,
    contacts: content.contacts
  }));
}

/* загрузка контента: content.json → fallback на встроенную копию (для локального просмотра без сервера) */
fetch("content/content.json", {
  cache: "no-cache"
}).then(r => {
  if (!r.ok) throw 0;
  return r.json();
}).catch(() => typeof __DEFAULT_CONTENT !== "undefined" ? __DEFAULT_CONTENT : null).then(content => {
  if (!content) return;
  ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, {
    content: content
  }));
});
