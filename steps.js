// Экраны для шагов. Кабинет повторяет настоящие страницы «Подписка» и «Установка», остальное схемы.
window.demo = (() => {
  const happIcon = new URL('icons/happ.webp', document.currentScript.src);
  const I = (d, s = 24) => `<svg class="di" viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true">${d}</svg>`;
  const P = {
    bell: '<path d="M6 16V10a6 6 0 0 1 12 0v6l1.500 2h-15L6 16Zm4 5h4"/>', menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    dev: '<rect x="2.500" y="5" width="14" height="11" rx="2"/><path d="M6 19h6"/><rect x="15" y="9" width="6.500" height="11" rx="1.500" fill="#0c0c0c"/>',
    copy: '<rect x="8" y="3.500" width="12.500" height="12.500" rx="1.500"/><path d="M8 8H3.500v12.500H16V16"/>', ok: '<path d="m5 12.500 4.500 4.500L19 7.500"/>',
    cal: '<rect x="3.500" y="5" width="17" height="15.500" rx="2"/><path d="M3.500 10h17M8 2.500V7m8-4.500V7"/>', ref: '<path d="M20 7v5h-5M4 17v-5h5m10-1a7.500 7.500 0 0 0-13-3M5 13a7.500 7.500 0 0 0 13 3"/>',
    home: '<path d="m3.500 11 8.500-8 8.500 8v10H15v-6H9v6H3.500Z"/>', star: '<path d="m11 5 2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Zm8-3v4m-2-2h4"/>', wal: '<rect x="3" y="5" width="18" height="15" rx="2.500"/><path d="M3 9h18m-5 5h1"/>',
    ppl: '<circle cx="8.500" cy="8.500" r="3.500"/><path d="M2 20c0-7 13-7 13 0m0-15a3.500 3.500 0 0 1 0 7m2 2c3 .5 5 2.500 5 6"/>', chat: '<path d="M4 20.500 5 16a8.500 8.500 0 1 1 3.500 3.300L4 20.500Z"/>',
    qr: '<path d="M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h2v2h-2zm4 0h2m-6 6h2m2-2h2v2"/>', down: '<path d="m6 9.500 6 6 6-6"/>', get: '<path d="M12 4v11m-4.500-4.500L12 15l4.500-4.500M4 16v4h16v-4"/>',
    cloud: '<path d="M7 17H6a4 4 0 0 1 0-8 6 6 0 0 1 11.500 0A4 4 0 0 1 18 17h-1m-5-5v8m-3-3 3 3 3-3"/>', ext: '<path d="M11 5H4v15h15v-7M14 4h6v6m0-6-9 9"/>', plus: '<path d="M12 5v14M5 12h14"/>',
    droid: '<path d="M6 10a6 6 0 0 1 12 0Zm0 0v7h12v-7M3 11v5m18-5v5M9 17v4m6-4v4M8 5 6.500 3M16 5l1.500-2"/>', phone: '<rect x="6" y="2.500" width="12" height="19" rx="2.500"/><path d="M11 18.500h2"/>', pc: '<rect x="3" y="4" width="18" height="12" rx="1.500"/><path d="M12 16v4m-4 0h8"/>',
    pow: '<path d="M12 3v9M7 6a8 8 0 1 0 10 0"/>', dots: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/>', fold: '<path d="M3 6h7l2 2.500h9V19H3Z" fill="currentColor"/>',
  };
  const names = { ios: 'iOS', android: 'Android', windows: 'Windows' }, t = on => on ? ' data-tap' : '';
  const top = `<div class="cbar"><span class="clogo"><svg viewBox="0 0 512 512" width="46" height="46"><g fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round"><path d="M106 106 406 406M406 106 106 406" stroke-width="30"/><path d="M172 106l84 84 84-84M172 406l84-84 84 84M106 172l84 84-84 84M406 172l-84 84 84 84" stroke-width="18"/></g></svg></span><b>XAMA</b><span class="cbtn">${I(P.bell)}</span>${I(P.menu, 26)}</div>`;
  const flag = (...c) => `<i class="fl" style="background:linear-gradient(${c[0]},${c.slice(1).map((x, i, a) => `${x} ${i / a.length * 100}% ${(i + 1) / a.length * 100}%`).join(',')})"></i>`;
  const sub = tap => ({ f: .5, h: `${top}<div class="cpage"><div class="ch">Подписка</div><div class="ccard big">
    <div class="cr"><div><small class="mono"><i class="dot"></i>НОРМА</small><strong>Стандартный</strong></div><span class="tag mono">АКТИВНА</span></div>
    <div class="cr tr"><span>ТРАФИК</span><span class="mono">0 МБ / 100,0 ГБ</span>${I(P.ref, 13)}</div><small>Сброс раз в 30 дней</small><div class="cbar2"></div>
    <div class="cgo"${t(tap === 'go')}><span class="cic">${I(P.dev, 19)}</span><span><b>Подключить устройство</b><small>0 из 1 подключено</small></span></div>
    <div class="clink"><span class="mono">https://…/ваша-ссылка</span><span class="ccopy${tap === 'copy' ? ' did' : ''}"${t(tap === 'copy')}>${I(P.copy, 18)}${I(P.ok, 18)}</span></div>
    <div class="cleft"><small><span class="cic s">${I(P.cal, 14)}</span>ОСТАЛОСЬ</small><div class="ctime">30<em>дн.</em> 00<u>:</u>00<u>:</u>00</div></div>
    <small>ЛОКАЦИИ</small><div class="cfl"><span>${flag('#eee', '#eee', '#2a4fa8', '#c33')}</span><span>${flag('0', '#111', '#c22', '#ec3')}${flag('0', '#48c', '#111', '#eee')}${flag('0', '#b33', '#eee', '#359')}${flag('0', '#eee', '#c34')}</span></div></div></div>
    <div class="cnav">${[['home', 'Главная'], ['star', 'Подписка'], ['wal', 'Баланс'], ['ppl', 'Рефералы'], ['chat', 'Поддержка']].map(([i, n], k) => `<span${k === 1 ? ' class="a"' : ''}>${I(P[i], 20)}${n}</span>`).join('')}</div>`.replace('linear-gradient(#eee,#eee', 'linear-gradient(180deg,#eee').replace(/linear-gradient\(0,/g, 'linear-gradient(180deg,') });
  const inst = (tap, d) => {
    return { f: tap === 'add' ? .6 : .2, h: `${top}<div class="cpage"><div class="cr"><div class="ch s">Установка</div><span class="cbtn">${I(P.qr, 20)}</span></div>
    <div class="csel">${I(P[{ android: 'droid', ios: 'phone', windows: 'pc' }[d]], 19)}<span>${names[d]}</span>${I(P.down, 17)}</div>
    <div class="capps"><span>INCY</span><span class="a"${t(tap === 'happ')}><i></i>Happ<img src="${happIcon}" alt=""></span></div>
    <div class="ccard st"><span class="cn">${I(P.get, 19)}</span><div><b>Установка приложения</b><i class="ln"></i><i class="ln"></i><i class="ln s"></i></div></div>
    <div class="ccard st"><span class="cn">${I(P.cloud, 19)}</span><div><b>Добавление подписки</b><p>Нажмите кнопку ниже, чтобы добавить подписку</p><span class="cb"${t(tap === 'add')}>${I(P.plus, 15)}Добавить подписку</span></div></div></div>` };
  };
  const pan = (title, body, icon = '') => ({ pan: 1, h: `<div class="pt">${icon}${title}</div>${body}` });
  const row = (a, b = '', tap, cls = '') => `<div class="pr ${cls}"${t(tap)}><span>${a}</span><em>${b}</em></div>`;
  const happ = `<img class="pi" src="${happIcon}" alt="">`;
  const paste = pan('Happ', `<div class="pplus">${I(P.plus, 20)}</div><div class="pmenu">${row('Вставить из буфера обмена', '', true)}</div><div class="late">${row('XAMA', 'Авто-выбор', 0, 'sel')}</div>`, happ);
  const power = pan('Happ', `${row('Авто-выбор', I(P.ok, 17), 0, 'sel')}<div class="ppow"><span data-tap>${I(P.pow, 46)}</span></div><div class="pst"><span>Подключить</span><span>Подключено</span></div>`, happ);
  const gone = `<div class="papp">${happ}<span><b>Happ</b><small>Приложение удалено</small></span></div>${row('Обновления', 'Не приходят')}`;
  const all = {
    sub: () => sub('go'), copy: () => sub('copy'), app: d => inst('happ', d), add: d => inst('add', d), paste: () => paste, power: () => power,
    ios0: () => pan('App Store, Россия', gone), android0: () => pan('Google Play', gone),
    ios1: () => pan('Учётная запись', row('Имя и почта', '›') + row('Страна/регион', 'Россия ›', true, 'sel') + row('История покупок', '›')),
    ios2: () => pan('Страна или регион', row('Россия') + row('Казахстан', I(P.ok, 17), true, 'sel') + row('США')),
    ios3: () => pan('App Store', `<div class="papp">${happ}<span><b>Happ</b><small>Глобальная версия</small></span></div><div class="pbtn" data-tap>Загрузить</div>`),
    transfer1: () => pan('Старый Happ', row('XAMA', I(P.dots, 20), true) + `<div class="late">${row('Изменить', 'Edit', 0, 'sel')}</div>`, happ),
    transfer2: () => pan('Изменить', `<small class="pl">Subscription</small><div class="pr"><span class="mono">https://…/ваша-ссылка</span><em class="ccopy did" data-tap>${I(P.copy, 18)}${I(P.ok, 18)}</em></div>`),
    transfer3: () => paste, transfer4: () => power,
    android1: () => pan('files-hub.com', `<div class="ptabs"><b>Stable</b><span>Beta</span><span>All</span></div>${row('Happ.apk<small>Android (universal)</small>', I(P.get, 20), true, 'sel')}`),
    android2: () => pan('Загрузки', row('Happ.apk<small>Скачано</small>', I(P.ok, 17), true, 'sel'), I(P.fold, 24)),
    android3: () => pan('Happ', `${row('Разрешить установку<small>из этого источника</small>', '<i class="tg"></i>')}<div class="pbtn" data-tap>Установить</div>`, happ),
    android4: () => power,
    windows1: () => pan('О системе', row('Тип системы<small>Процессор x64</small>', '', true, 'sel') + row('Оперативная память', '…')),
    windows2: () => pan('Happ для Windows', '<div class="pbtn" data-tap>Скачать для x64</div><div class="pbtn g">Версия для ARM64</div>', happ),
    windows3: () => pan('Загрузки', row('setup-Happ.x64.exe<small>Приложение</small>', '', true, 'sel'), I(P.fold, 24)),
    windows4: () => pan('Пуск', `<div class="pr"><span class="mono">Happ</span><em>Enter</em></div><div class="papp" data-tap>${happ}<span><b>Happ</b><small>Приложение</small></span></div>`),
  };
  // Меняет экран: старый уезжает, новый приезжает с нужной стороны.
  return (stage, name, dir = 1, device = 'android') => {
    const s = all[name](device), next = document.createElement('div');
    const wide = device === 'windows' && !s.pan;
    next.className = 'lay ' + (s.pan ? 'is-pan' : wide ? 'is-win' : 'is-phone');
    next.style.setProperty('--f', s.f ?? .5);
    next.innerHTML = s.pan ? `<div class="pan">${s.h}</div>` : `<div class="dev">${wide ? '<div class="wtop"><i></i><i></i><i></i><span>lk.xama.life</span></div>' : '<div class="isl"></div>'}<div class="cab">${s.h}</div></div>`;
    const old = stage.lastElementChild; stage.append(next);
    if (old && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const o = { duration: 520, easing: 'cubic-bezier(.3,.85,.2,1)' };
      old.animate([{}, { transform: `translateX(${-dir * 45}%) scale(.92)`, opacity: 0 }], { ...o, fill: 'forwards' }).onfinish = () => old.remove();
      next.animate([{ transform: `translateX(${dir * 60}%) scale(.92)`, opacity: 0 }, {}], o);
    } else old?.remove();
  };
})();

// На телефоне переключатель страниц не закрывает текст: прячется при прокрутке вниз и на шагах, возвращается при прокрутке вверх.
(() => {
  const bar = document.querySelector('.switch');
  let last = scrollY;
  const away = on => bar.classList.toggle('away', on);
  addEventListener('scroll', () => {
    const y = scrollY, end = document.documentElement.scrollHeight - innerHeight;
    if (y < 10 || y > end - 10) away(false);
    else if (Math.abs(y - last) < 8) return;
    else away(y > last);
    last = y;
  }, { passive: true });
  document.addEventListener('click', event => { if (event.target.closest('.go, .segs')) away(true); });
  bar.addEventListener('focusin', () => away(false));
})();
