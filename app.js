const PAGE = /\/list\.html$/.test(location.pathname) ? 'list' : 'send';
// 저장하는 곳의 주소는 코드에 적지 않고 링크의 # 뒤에 붙여 준다. 한 번 열면 이 브라우저가 기억한다
let STORE = (location.hash.match(/^#([\w-]{20,})$/) || [])[1] || '';
try { if (STORE) localStorage.setItem('sermon-store', STORE); else STORE = localStorage.getItem('sermon-store') || ''; } catch (e) {}
const FULL = '창세기 출애굽기 레위기 민수기 신명기 여호수아 사사기 룻기 사무엘상 사무엘하 열왕기상 열왕기하 역대상 역대하 에스라 느헤미야 에스더 욥기 시편 잠언 전도서 아가 이사야 예레미야 예레미야애가 에스겔 다니엘 호세아 요엘 아모스 오바댜 요나 미가 나훔 하박국 스바냐 학개 스가랴 말라기 마태복음 마가복음 누가복음 요한복음 사도행전 로마서 고린도전서 고린도후서 갈라디아서 에베소서 빌립보서 골로새서 데살로니가전서 데살로니가후서 디모데전서 디모데후서 디도서 빌레몬서 히브리서 야고보서 베드로전서 베드로후서 요한일서 요한이서 요한삼서 유다서 요한계시록'.split(' ');
const ABBR = '창 출 레 민 신 수 삿 룻 삼상 삼하 왕상 왕하 대상 대하 스 느 에 욥 시 잠 전 아 사 렘 애 겔 단 호 욜 암 옵 욘 미 나 합 습 학 슥 말 마 막 눅 요 행 롬 고전 고후 갈 엡 빌 골 살전 살후 딤전 딤후 딛 몬 히 약 벧전 벧후 요일 요이 요삼 유 계'.split(' ');
const BOOK = { '요한1서': '요한일서', '요한2서': '요한이서', '요한3서': '요한삼서', '계시록': '요한계시록', '애가': '예레미야애가' };
FULL.forEach((f, i) => { BOOK[f] = f; BOOK[ABBR[i]] = f; });
const LAST = [[31,25,24,26,32,22,24,22,29,32,32,20,18,24,21,16,27,33,38,18,34,24,20,67,34,35,46,22,35,43,55,32,20,31,29,43,36,30,23,23,57,38,34,34,28,34,31,22,33,26],[22,25,22,31,23,30,25,32,35,29,10,51,22,31,27,36,16,27,25,26,36,31,33,18,40,37,21,43,46,38,18,35,23,35,35,38,29,31,43,38],[17,16,17,35,19,30,38,36,24,20,47,8,59,57,33,34,16,30,37,27,24,33,44,23,55,46,34],[54,34,51,49,31,27,89,26,23,36,35,16,33,45,41,50,13,32,22,29,35,41,30,25,18,65,23,31,40,16,54,42,56,29,34,13],[46,37,29,49,33,25,26,20,29,22,32,32,18,29,23,22,20,22,21,20,23,30,25,22,19,19,26,68,29,20,30,52,29,12],[18,24,17,24,15,27,26,35,27,43,23,24,33,15,63,10,18,28,51,9,45,34,16,33],[36,23,31,24,31,40,25,35,57,18,40,15,25,20,20,31,13,31,30,48,25],[22,23,18,22],[28,36,21,22,12,21,17,22,27,27,15,25,23,52,35,23,58,30,24,42,15,23,29,22,44,25,12,25,11,31,13],[27,32,39,12,25,23,29,18,13,19,27,31,39,33,37,23,29,33,43,26,22,51,39,25],[53,46,28,34,18,38,51,66,28,29,43,33,34,31,34,34,24,46,21,43,29,53],[18,25,27,44,27,33,20,29,37,36,21,21,25,29,38,20,41,37,37,21,26,20,37,20,30],[54,55,24,43,26,81,40,40,44,14,47,40,14,17,29,43,27,17,19,8,30,19,32,31,31,32,34,21,30],[17,18,17,22,14,42,22,18,31,19,23,16,22,15,19,14,19,34,11,37,20,12,21,27,28,23,9,27,36,27,21,33,25,33,27,23],[11,70,13,24,17,22,28,36,15,44],[11,20,32,23,19,19,73,18,38,39,36,47,31],[22,23,15,17,14,14,10,17,32,3],[22,13,26,21,27,30,21,22,35,22,20,25,28,22,35,22,16,21,29,29,34,30,17,25,6,14,23,28,25,31,40,22,33,37,16,33,24,41,30,24,34,17],[6,12,8,8,12,10,17,9,20,18,7,8,6,7,5,11,15,50,14,9,13,31,6,10,22,12,14,9,11,12,24,11,22,22,28,12,40,22,13,17,13,11,5,26,17,11,9,14,20,23,19,9,6,7,23,13,11,11,17,12,8,12,11,10,13,20,7,35,36,5,24,20,28,23,10,12,20,72,13,19,16,8,18,12,13,17,7,18,52,17,16,15,5,23,11,13,12,9,9,5,8,28,22,35,45,48,43,13,31,7,10,10,9,8,18,19,2,29,176,7,8,9,4,8,5,6,5,6,8,8,3,18,3,3,21,26,9,8,24,13,10,7,12,15,21,10,20,14,9,6],[33,22,35,27,23,35,27,36,18,32,31,28,25,35,33,33,28,24,29,30,31,29,35,34,28,28,27,28,27,33,31],[18,26,22,16,20,12,29,17,18,20,10,14],[17,17,11,16,16,13,13,14],[31,22,26,6,30,13,25,22,21,34,16,6,22,32,9,14,14,7,25,6,17,25,18,23,12,21,13,29,24,33,9,20,24,17,10,22,38,22,8,31,29,25,28,28,25,13,15,22,26,11,23,15,12,17,13,12,21,14,21,22,11,12,19,12,25,24],[19,37,25,31,31,30,34,22,26,25,23,17,27,22,21,21,27,23,15,18,14,30,40,10,38,24,22,17,32,24,40,44,26,22,19,32,21,28,18,16,18,22,13,30,5,28,7,47,39,46,64,34],[22,22,66,22,22],[28,10,27,17,17,14,27,18,11,22,25,28,23,23,8,63,24,32,14,49,32,31,49,27,17,21,36,26,21,26,18,32,33,31,15,38,28,23,29,49,26,20,27,31,25,24,23,35],[21,49,30,37,31,28,28,27,27,21,45,13],[11,23,5,19,15,11,16,14,17,15,12,14,16,9],[20,32,21],[15,16,15,13,27,14,17,14,15],[21],[17,10,10,11],[16,13,12,13,15,16,20],[15,13,19],[17,20,19],[18,15,20],[15,23],[21,13,10,14,11,15,14,23,17,12,17,14,9,21],[14,17,18,6],[25,23,17,25,48,34,29,34,38,42,30,50,58,36,39,28,27,35,30,34,46,46,39,51,46,75,66,20],[45,28,35,41,43,56,37,38,50,52,33,44,37,72,47,20],[80,52,38,44,39,49,50,56,62,42,54,59,35,35,32,31,37,43,48,47,38,71,56,53],[51,25,36,54,47,71,53,59,41,42,57,50,38,31,27,33,26,40,42,31,25],[26,47,26,37,42,15,60,40,43,48,30,25,52,28,41,40,34,28,41,38,40,30,35,27,27,32,44,31],[32,29,31,25,21,23,25,39,33,21,36,21,14,23,33,27],[31,16,23,21,13,20,40,13,27,33,34,31,13,40,58,24],[24,17,18,18,21,18,16,24,15,18,33,21,13],[24,21,29,31,26,18],[23,22,21,32,33,24],[30,30,21,23],[29,23,25,18],[10,20,13,18,28],[12,17,18],[20,15,16,16,25,21],[18,26,17,22],[16,15,15],[25],[14,18,19,16,14,20,28,13,28,39,40,29,25],[27,26,18,17,20],[25,25,22,19,14],[21,22,18],[10,29,24,21,21],[13],[15],[25],[20,29,22,11,14,17,17,13,21,11,19,17,18,20,8,21,18,24,21,15,27,21]];
const app = document.getElementById('app');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const BAD_NET = '인터넷 연결을 확인해 주세요.';

// 저장하는 곳(앱스 스크립트) 부르기. 구글 로그인 정보는 보내지 않는다. 30초 동안 답이 없으면 실패로 본다
async function call(name, ...args) {
  const stop = new AbortController(), t = setTimeout(() => stop.abort(), 30000);
  let r;
  try {
    const res = await fetch('https://script.google.com/macros/s/' + STORE + '/exec', { method: 'POST', credentials: 'omit', signal: stop.signal, body: JSON.stringify({ name, args }) });
    r = JSON.parse(await res.text());
  } catch (e) { throw new Error(BAD_NET); }
  finally { clearTimeout(t); }
  if (!r.ok) throw new Error(r.error);
  return r.result;
}
function dayText(iso, week) {
  const [y, m, d] = iso.split('-').map(Number);
  return m + '월 ' + d + '일' + (week ? ' ' + '일월화수목금토'[new Date(y, m - 1, d).getDay()] + '요일' : '');
}
function waitScreen(text, retry) {
  app.innerHTML = '<div class="wait" role="status"><div>' + esc(text) + '</div>' + (retry ? '<button class="main" id="retry">다시 불러오기</button>' : '') + '</div>';
  if (retry) document.getElementById('retry').onclick = retry;
}

/* ---------- 목사님 화면 ---------- */
const S = { slots: [], service: 0, sent: {}, drafts: {}, verses: [], openId: null, text: '', error: '', newOn: false, bigOn: false, removed: null, failed: '', tried: '', batch: [], done: [], sending: false, view: 'form', loadedAt: 0 };
let nextId = 1;

// 장절이 성경에 있는지 확인한다
function check(book, c, a, b) {
  const chapters = LAST[FULL.indexOf(book)], unit = book === '시편' ? '편' : '장', last = chapters[c - 1];
  if (c < 1 || c > chapters.length) return { error: book + '은(는) ' + chapters.length + unit + '까지 있습니다.' };
  if (b < a) return { error: '끝 절이 시작 절보다 앞에 있습니다. 숫자를 확인해 주세요.' };
  if (a < 1 || b > last) {
    // '78:3233'처럼 줄표가 빠진 것으로 보이면 고칠 말을 함께 준다
    const t = String(a), h = t.length / 2, x = +t.slice(0, h), y = +t.slice(h), fix = a === b && h % 1 === 0 && x > 0 && x < y && y <= last;
    return { error: book + ' ' + c + unit + '은 ' + last + '절까지 있습니다.', fix: fix ? { from: t, to: x + '-' + y } : null };
  }
  return { from: a, to: b, full: book + ' ' + c + unit + ' ' + (b > a ? a + '-' + b : a) + '절' };
}

// 책 이름은 '고린도 전서'처럼 띄어 써도 읽는다. 긴 이름부터 맞춰 본다
const BOOK_RE = '(' + Object.keys(BOOK).sort((a, b) => b.length - a.length).map((n) => n.split('').join('\\s*')).join('|') + ')';
const SEP = '\\s*[장편:;.]\\s*', TO = '(?:\\s*-\\s*(?:(\\d+)\\s*[장편:]\\s*)?(\\d+)\\s*절?)?';
const REF = new RegExp('^' + BOOK_RE + '\\s*(\\d+)' + SEP + '(\\d+)\\s*절?' + TO), NEXT_CH = new RegExp('^(\\d+)' + SEP + '(\\d+)\\s*절?' + TO);
const NEXT_V = /^(\d+)\s*절?(?:\s*-\s*(\d+)\s*절?)?/, BOOK_NUM = new RegExp('^' + BOOK_RE + '\\s*\\d');
const WORD = '(전체\\s*(?:화면|자막)?|하단\\s*(?:자막)?|새\\s*번역|개역\\s*개정)';
const MARK = new RegExp('^-?\\s*(?:[(\\[]\\s*' + WORD + '(?:\\s*[,/]?\\s*' + WORD + ')?\\s*[)\\]]|' + WORD + '(?![가-힣]))');
const TIME = /^(오전|오후)\s*\d{1,2}:\d{2}$/;

// 한 줄에 적힌 장절을 앞에서부터 읽는다. 읽고 남은 글은 rest
function readRefs(t) {
  const items = [];
  let rest = t, book = '', ch = 0, open = 0, pre = {}, m;
  for (;;) {
    rest = rest.replace(/^[\s,;/|&+·]+/, '').replace(/^(?:와|과|및|그리고)\s+/, '');
    if ((m = rest.match(MARK))) {   // '(전체)' '(새번역)'은 바로 앞의 장절들에, 맨 앞에 있으면 뒤의 장절에 적용
      const set = { ...(/전체/.test(m[0]) && { big: true }), ...(/새/.test(m[0]) && { isNew: true }) };
      if (items.length) items.slice(open).forEach((r) => Object.assign(r, set)); else Object.assign(pre, set);
      rest = rest.slice(m[0].length);
      if (!MARK.test(rest.trim())) open = items.length;
      continue;
    }
    let a, c2, b;
    if ((m = rest.match(REF))) { book = BOOK[m[1].replace(/\s/g, '')]; ch = +m[2]; a = m[3]; c2 = m[4]; b = m[5]; }
    else if (book && (m = rest.match(NEXT_CH))) { ch = +m[1]; a = m[2]; c2 = m[3]; b = m[4]; }   // '요 3:16, 4:2'
    else if (book && (m = rest.match(NEXT_V))) { a = m[1]; b = m[2]; }                            // '요 3:16, 18'
    else break;
    const raw = m[0].trim();
    rest = rest.slice(m[0].length);
    items.push({ raw, ...pre, ...(c2 && +c2 !== ch ? { error: '장이 바뀌는 구절은 둘로 나눠 적어 주세요. 예: 사 54:13-17, 사 55:1-2' } : check(book, ch, +a, +(b || a))) });
  }
  return { items, rest: rest.replace(/^[\s.)"'”’]+$/, '') };
}
// 한 줄을 읽는다: 예배 이름, 장절, 장절 뒤에 본문, 그 밖의 문장은 주제
function readLine(line) {
  const own = line.replace(/^\s*\[[^\]]+\]\s*\[(?:오전|오후)\s*\d+:\d+\]/, '')   // 카톡 PC에서 복사하면 붙는 [이름] [오후 8:42]
    .replace(/^[\s\-–—ㅡ•·*▶►▷■□●○◆◇★☆※#>✔✅]+/, '').trim();
  const s = own.normalize('NFKC').replace(/[“”"‘’']/g, '').replace(/[∼〜~–—−]/g, '-').replace(/(\d\s*절?)\s*(?:에서|부터)\s*(\d+\s*절?)(?:까지)?/g, '$1-$2').trim();
  const name = s.replace(/\d+\s*월\s*\d+\s*일|\d+\s*[/.]\s*\d+/g, '').replace(/[\s:<>[\](),.-]/g, '');
  const day = !TIME.test(s) && name.match(/^(?:주일|일요일)?(?:(오전|낮|오전[12]부|[12]부)|(오후)|수요일?)(?:저녁)?(?:예배|기도회)?(?:설교)?(?:참고)?(?:자막)?$/);
  if (day) return [{ slot: day[1] ? 0 : day[2] ? 1 : 2 }];
  if (/^(?:특별)?(?:새벽|금요일?|철야|성탄절?|송구영신|신년|부활절?|추수감사절?|맥추감사절?)(?:예배|기도회)?$/.test(name)) return [{ raw: s, tried: true, error: '‘' + own + '’에 쓸 것은 위에서 ‘다른 예배’를 누르고 따로 넣어 주세요.' }];

  const t = s.replace(/^(?:\(\d+\)|\d+\s*[.),])\s*/, ''), bare = t.replace(/^\d+\s+/, '');
  const { items, rest } = readRefs(BOOK_NUM.test(bare) ? bare : t);
  if (items.length && !rest) return items;
  if (items.length === 1 && !items[0].error && rest.length > 5 && /[가-힣]/.test(rest) && !/^[가-힣]+\s*\d+\s*[:장편]/.test(rest)) return [{ ...items[0], body: rest.replace(/^[\s.)-]+/, '') }];
  if (items.length || BOOK_NUM.test(t) || BOOK[t] || /^[가-힣]{1,8}\s*\d+\s*(?:[:장편]\s*\d*|)\s*절?(?:\s*-\s*\d+)?$/.test(t) || !/[가-힣]/.test(t)) {
    const only = BOOK_NUM.test(t) && /^\D+\d+\s*[장편]?$/.test(t);
    return [{ raw: t, tried: true, error: only ? '몇 절인지도 적어 주세요. 예: 시 23:1-6' : (items.find((r) => r.error) || {}).error || '‘' + t + '’를 읽지 못했습니다. ‘요 3:16’처럼 적어 주세요.' }];
  }
  return [{ full: own.replace(/\s*[(\[]\s*(?:전체|하단)\s*(?:화면|자막)?\s*[)\]]$/, '').slice(0, 300), isText: true, numbered: t !== s }];
}
const HELLO = /집사님|권사님|장로님|전도사님|부탁(?:드|합|해)|수고(?:하셨|하세요|하십|많으|해)|안녕하|^(?:네|예)[\s,.]|알겠습니다|(?:저녁|밤|하루|주말|시간|한 주).*(?:되세요|되십시오|보내세요)/;
const isHello = (l) => HELLO.test(l) || (/(?:감사합니다|고맙습니다)[\s.!~^]*$/.test(l) && !/하나님|주님|예수/.test(l)) || TIME.test(l) || /^-{3,}/.test(l) || /^\S{2,4}\s*(?:목사|전도사|집사|장로|권사)님?$/.test(l);

// 붙여넣은 글 전체를 읽는다. 인사말, 그리고 예배 이름보다 앞에 있는 번호 없는 문장은 뺀다
function readAll(text, isNew) {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean), read = lines.map(readLine);
  const start = read.findIndex((r) => r[0].slot !== undefined), out = [], skipped = [];
  let last = null;
  lines.forEach((line, i) => {
    const items = read[i], one = items[0], plain = one.isText && !one.numbered, num = line.match(/^(\d+)(\s*[.)])?\s+?[가-힣]/) || line.match(/^(\d+)(\s*[.)])\s*[가-힣]/);
    // 장절 아래에 '11 육체의 생명은 …'처럼 절 번호로 시작하는 줄은 그 구절의 본문
    const body = last && one.isText && ((num && +num[1] >= last.r.from && +num[1] <= last.r.to && !(num[2] && (last.numbered || last.r.from === 1))) || ((last.r.isNew || isNew) && plain && !isHello(line)));
    if (body) { last.r.body = (last.r.body ? last.r.body + '\n' : '') + line; return; }
    if ((one.isText || one.error) && !one.numbered && !one.tried && isHello(line) || (one.error && isHello(line)) || (i < start && (plain || (one.error && !one.tried)))) { if (line !== '') skipped.push(line); return; }
    items.forEach((r) => out.push({ line, ...r }));
    const end = out[out.length - 1];
    last = end.full && !end.isText ? { r: end, numbered: /^\s*\(?\d+\s*[.)]/.test(line) } : null;
  });
  return { items: out, skipped, many: lines.length > 1 };
}

const slot = () => S.slots[S.service];
const keyOf = (o) => o.date + '|' + o.service.trim();
const pack = (list) => list.map((v) => ({ ref: v.full.replace(/\s+/g, ' ').trim(), text: v.body.trim(), version: v.isText ? '주제' : v.isNew ? '새번역' : '개역개정', full: !!v.big && !v.isText }));
const snap = (list) => JSON.stringify(pack(list).map((v) => [v.ref, v.text, v.version, v.full]));
const sentNow = () => S.sent[keyOf(slot())];
const unpack = (list) => list.map((v) => ({ id: nextId++, full: v.ref, body: v.text, isNew: v.version === '새번역', isText: v.version === '주제', big: v.full }));

// 적던 내용은 휴대폰에 보관해서 화면을 닫아도 남는다 (저장이 막힌 브라우저에서는 건너뜀)
function saveDraft() {
  const o = slot(), sent = sentNow();
  S.drafts[draftKey(S.service)] = { date: o.date, service: o.service, base: sent ? sent.count : 0, verses: S.verses };
  try { localStorage.setItem('sermon-drafts', JSON.stringify(S.drafts)); } catch (e) {}
}
// 이 예배의 자막: 적던 것이 있으면 그것, 없으면 이미 보낸 것
const NAMES = ['오전', '오후', '수요'];
const draftKey = (i) => i === 3 ? 'other' : keyOf(S.slots[i]);
function versesOf(i) {
  if (i === S.service) return S.verses;
  const d = S.drafts[draftKey(i)], sent = S.sent[keyOf(S.slots[i])];
  return d && d.date >= S.today && d.base === (sent ? sent.count : 0) ? d.verses : sent ? unpack(sent.verses) : [];
}
function stateOf(i) {
  const sent = S.sent[keyOf(S.slots[i])], list = versesOf(i);
  return { sent: !!sent, n: list.length, same: sent ? snap(list) === JSON.stringify(sent.verses.map((v) => [v.ref, v.text, v.version, v.full])) : !list.length };
}
// 한 번에 붙여넣은 예배들은 보내기도 한 번에 한다
const sendSlots = () => S.batch.includes(S.service) ? S.batch : [S.service];
function openSlot(i) {
  S.service = -1;
  const d = S.drafts[draftKey(i)];
  if (i === 3 && d && d.date >= S.today) Object.assign(S.slots[3], { date: d.date, service: d.service });
  S.verses = versesOf(i).map((v) => ({ ...v, id: nextId++ }));
  S.service = i;
  Object.assign(S, { openId: null, text: '', error: '', fix: null, newOn: false, bigOn: false, removed: null, failed: '', tried: '', note: '' });
}
function nextDay(today, day, passed) {
  const [y, m, d] = today.split('-').map(Number), t = new Date(Date.UTC(y, m - 1, d));
  let add = (day - t.getUTCDay() + 7) % 7;
  if (!add && passed) add = 7;
  t.setUTCDate(t.getUTCDate() + add);
  return t.toISOString().slice(0, 10);
}
async function startSend() {
  waitScreen('불러오는 중입니다');
  let r;
  try { r = await call('loadSent'); } catch (e) { waitScreen('불러오지 못했습니다. ' + BAD_NET, startSend); return; }
  S.today = r.today; S.loadedAt = Date.now();
  S.sent = {};
  r.sent.forEach((g) => { S.sent[g.date + '|' + g.service] = g; });
  const sun = nextDay(r.today, 0, r.hour >= 18), wed = nextDay(r.today, 3, r.hour >= 22);
  S.slots = [{ service: '주일 오전예배', date: sun }, { service: '주일 오후예배', date: sun }, { service: '수요예배', date: wed }, { service: '', date: r.today }];
  try { S.drafts = JSON.parse(localStorage.getItem('sermon-drafts')) || {}; } catch (e) { S.drafts = {}; }
  Object.keys(S.drafts).forEach((k) => { if (S.drafts[k].date < r.today) delete S.drafts[k]; });
  S.view = 'form'; S.batch = [];
  openSlot(0);
  drawSend();
}

function sendState() {
  const slots = sendSlots(), all = slots.map((i) => ({ i, ...stateOf(i) })), todo = all.filter((x) => !x.same);
  const typed = !!S.text.trim(), me = todo[0] || all[0];
  if (S.sending) return { off: true, label: '보내는 중입니다' };
  if (typed && S.text.trim().includes('\n')) return { off: false, label: '붙여넣은 글 추가하기' };
  if (!todo.length && !typed) return { off: true, label: all.some((x) => x.sent) ? '바뀐 것이 없습니다' : '자막을 추가해 주세요' };
  if (S.failed) return { off: false, label: '다시 시도' };
  if (todo.length > 1) return { off: false, label: todo.map((x) => NAMES[x.i] + ' ' + x.n + '개').join(', ') + ' 보내기' };
  const who = slots.length > 1 && todo.length ? NAMES[me.i] + ' ' : '';
  return { off: false, label: who + (me.sent ? (me.n ? '자막 ' + me.n + '개 다시 보내기' : typed ? '다시 보내기' : '모두 지우고 다시 보내기') : me.n ? '자막 ' + me.n + '개 보내기' : '보내기') };
}
// 붙여넣은 줄 수만큼 입력칸을 늘린다
function fitVerse() {
  const t = document.getElementById('verse');
  if (t) { t.style.height = ''; t.style.height = Math.max(62, t.scrollHeight + 4) + 'px'; }
}
function drawButton() {
  const b = document.getElementById('send'), st = sendState();
  if (b) { b.textContent = st.label; b.disabled = st.off; }
}
function verseHtml(v, i) {
  const has = !!v.body.trim(), open = S.openId === v.id, ref = esc(v.full);
  const text = v.isText;
  return '<li data-id="' + v.id + '"><div class="row"><div class="ref' + (text ? ' text' : '') + '">' + (text ? '' : (i + 1) + '. ') + ref + '</div>'
    + '<button class="grab" data-act="grab" aria-label="' + ref + ' 끌어서 옮기기"><svg width="26" height="20" viewBox="0 0 26 20" aria-hidden="true"><path d="M2 3H24M2 10H24M2 17H24" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></button></div>'
    + (v.isNew || v.big || text ? '<div class="checks">' + (text ? '<span class="tag gray">주제</span>' : '') + (v.isNew ? '<span class="tag">새번역</span>' : '') + (v.big ? '<span class="tag">전체화면</span>' : '') + '</div>' : '')
    + (v.isNew && !has ? '<p class="err need">새번역은 본문을 붙여넣어 주세요.</p>' : '')
    + (has && !open ? '<p class="body">' + esc(v.body) + '</p>' : '')
    + (open ? (text ? '' : '<div class="checks"><label class="check"><input type="checkbox" data-act="isNew"' + (v.isNew ? ' checked' : '') + '>새번역</label><label class="check"><input type="checkbox" data-act="big"' + (v.big ? ' checked' : '') + '>전체화면</label></div>') + '<label class="plain">'
      + (text ? '자막에 나올 주제입니다.' : v.isNew ? '새번역 본문을 복사해서 붙여넣어 주세요.' : '비워 두시면 성경에서 찾아 넣습니다.')
      + '<textarea data-act="body" placeholder="' + (text ? '주제를 적어 주세요' : '복사한 본문을 여기에 붙여넣으세요') + '">' + esc(text ? v.full : v.body) + '</textarea></label>' : '')
    + '<div class="tools"><button class="small" data-act="toggle">' + (open ? '다 고쳤어요' : '고치기') + '</button>'
    + '<button class="small quiet" data-act="remove" aria-label="' + ref + ' 지우기">지우기</button>'
    + '<span><button class="move" data-act="up" aria-label="' + ref + ' 위로 옮기기"' + (i ? '' : ' disabled') + '>위로</button>'
    + '<button class="move" data-act="down" aria-label="' + ref + ' 아래로 옮기기"' + (i < S.verses.length - 1 ? '' : ' disabled') + '>아래로</button></span></div></li>';
}
function slotMark(i) {
  const st = stateOf(i);
  return st.same ? (st.sent ? ', 보냄' : '') : ', ' + st.n + '개 아직';
}
function drawSend(focusId) {
  const old = app.querySelector('.scroll'), at = old ? old.scrollTop : 0;
  const o = slot();
  if (S.view === 'sent') {
    app.innerHTML = '<div class="done"><svg width="76" height="76" viewBox="0 0 76 76" aria-hidden="true" style="flex:none"><circle cx="38" cy="38" r="38" fill="#16306f"/><path d="M22 39 L33 50 L55 27" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
      + '<div role="status"><h1>보냈습니다</h1>' + S.done.map((d) => '<p style="font-size:21px;line-height:1.45;margin-top:8px">' + esc(d.name) + (d.list.length ? '에 쓸 자막 ' + d.list.length + '개' : ' 자막을 모두 지웠습니다') + '</p>').join('') + '</div>'
      + '<ul class="scroll">' + S.done.flatMap((d) => d.list).map((v) => '<li>' + esc(v.full) + (v.big ? '<small>전체화면</small>' : '') + (v.isNew ? '<small>새번역</small>' : v.body.trim() ? '<small>붙여넣은 본문 포함</small>' : '') + '</li>').join('') + '</ul>'
      + '<p class="plain">바뀌면 고쳐서 다시 보내시면 됩니다.</p><button class="main line2" data-act="edit">고치거나 더 추가하기</button></div>';
    return;
  }
  app.innerHTML = '<div class="scroll"><div class="top"><div class="brand">설교참고자막</div>'
    + (sentNow() ? '<div class="box" role="status"><b>이미 보낸 자막입니다</b>고치면 ‘다시 보내기’를 누를 수 있습니다.<br>예배 직전이면 따로 연락해 주세요.</div>' : '')
    + '<h1>어느 예배에 쓰시나요?</h1><div class="two">'
    + S.slots.map((x, i) => '<button class="svc" data-act="slot" data-i="' + i + '" aria-pressed="' + (i === S.service) + '"><b>' + (i < 3 ? x.service : '다른 예배') + '</b>' + (i < 3 ? dayText(x.date) + slotMark(i) : '날짜 직접 고르기') + '</button>').join('') + '</div>'
    + (S.service === 3 ? '<div class="two"><label class="field">날짜<input type="date" id="odate" min="' + S.today + '" value="' + esc(o.date) + '"></label><label class="field">예배 이름<input type="text" id="oname" maxlength="20" value="' + esc(o.service) + '" placeholder="예: 새벽예배"></label></div>' : '')
    + '</div><div class="entry"><label for="verse">설교참고자막</label><div class="line"><textarea id="verse" rows="1" autocomplete="off" enterkeyhint="done" placeholder="요 3:16-18">' + esc(S.text) + '</textarea><button id="add" data-act="add">추가</button></div>'
    + '<div class="checks"><label class="check"><input type="checkbox" id="newOn"' + (S.newOn ? ' checked' : '') + '>새번역</label><label class="check"><input type="checkbox" id="bigOn"' + (S.bigOn ? ' checked' : '') + '>전체화면</label></div>'
    + '<p class="err" role="alert" id="error">' + esc(S.error) + '</p>'
    + (S.fix ? '<button class="small" data-act="fix" style="align-self:flex-start">' + esc(S.fix.to) + '절로 고치기</button>' : '')
    + '<p class="plain">카톡 글을 그대로 붙여넣어도 됩니다. 한 줄이 자막 하나가 됩니다. 순서는 ≡ 를 누른 채 끌어서 바꿉니다.</p></div>'
    + (S.note ? '<p role="status" style="padding:0 20px 14px;font-size:18px;color:#16306f">' + esc(S.note) + '</p>' : '') + '<ol id="list">' + S.verses.map(verseHtml).join('') + '</ol></div>'
    + '<div class="foot">'
    + (S.removed ? '<div class="row" role="status" style="font-size:18px"><span>자막을 지웠습니다</span><button class="small" data-act="undo">되돌리기</button></div>' : '')
    + (S.tried ? '<p class="err" role="alert">' + esc(S.tried) + '</p>' : '')
    + (S.failed ? '<div class="box red" role="alert"><b>보내지 못했습니다</b>' + esc(S.failed) + ' 적은 내용은 그대로 있습니다.</div>' : '')
    + '<button class="main" id="send" data-act="send"></button></div>';
  drawButton(); fitVerse();
  app.querySelector('.scroll').scrollTop = at;
  if (focusId) { const el = document.getElementById(focusId) || app.querySelector(focusId); if (el) el.focus({ preventScroll: focusId === 'verse' }); }
}

// 입력칸의 글을 목록에 넣는다. 모두 읽었으면 true
function addTyped() {
  const { items, skipped, many } = readAll(S.text, S.newOn), wrong = items.filter((r) => r.error);
  S.error = ''; S.fix = null; S.removed = null; S.tried = ''; S.note = '';
  if (!items.length) { S.error = skipped.length ? '인사말만 있고 자막으로 넣을 것이 없습니다.' : '장절이나 주제를 먼저 적어 주세요. 예: 요 3:16-18'; return false; }
  if (wrong.length) { S.error = (many ? '‘' + wrong[0].line + '’ 줄을 고쳐 주세요. ' : '') + wrong[0].error; S.fix = wrong[0].fix; }
  if (wrong.length && many) return false;   // 여러 줄이면 다 읽힌 뒤에 한꺼번에 넣어야 예배와 순서가 맞는다
  const isNew = S.newOn, big = S.bigOn, text = wrong.map((r) => r.raw).join(', '), error = S.error, fix = S.fix, added = {}, slots = [];
  let twice = 0;
  items.filter((r) => !r.error).forEach((r) => {
    if (r.slot !== undefined) {
      saveDraft();
      if (r.slot !== S.service) openSlot(r.slot);
      if (!slots.includes(r.slot)) slots.push(r.slot);
      return;
    }
    if (many && S.verses.some((v) => v.full === r.full)) { twice++; return; }   // 같은 카톡을 두 번 붙여넣은 경우
    if (!slots.includes(S.service)) slots.push(S.service);
    S.verses.push({ id: nextId++, full: r.full, body: r.body || '', isText: !!r.isText, isNew: !r.isText && (isNew || !!r.isNew), big: !r.isText && (big || !!r.big) });   // 주제는 항상 하단자막
    added[S.service] = (added[S.service] || 0) + 1;
  });
  saveDraft();
  if (many && slots.length) {
    openSlot(slots[0]);
    S.batch = slots.length > 1 ? slots : [];
    S.note = slots.map((i) => (S.slots[i].service.trim() || '다른 예배') + ' ' + (added[i] || 0) + '개').join(', ') + '를 넣었습니다.' + (slots.length > 1 ? ' 위에서 예배를 누르면 따로 볼 수 있습니다.' : '');
  }
  if (skipped.length) S.note += ' 인사말로 보고 뺀 줄: ' + skipped.map((l) => '‘' + (l.length > 16 ? l.slice(0, 16) + '…' : l) + '’').join(', ');
  if (twice) S.note += ' 이미 있는 자막 ' + twice + '개는 다시 넣지 않았습니다.';
  const need = S.verses.find((v) => v.isNew && !v.body);
  Object.assign(S, { text, error, fix, openId: need ? need.id : null, newOn: !!text && isNew, bigOn: !!text && big });
  return !text;
}
async function send() {
  if (S.sending) return;
  S.tried = ''; S.failed = '';
  const many = S.text.trim().includes('\n');
  if (S.text.trim() && (!addTyped() || many)) { drawSend(S.error ? 'verse' : null); return; }   // 여러 줄은 목록을 확인한 뒤 보낸다
  const o = slot();
  if (!o.date || !o.service.trim()) { S.tried = '날짜와 예배 이름을 적어 주세요.'; drawSend(o.date ? 'oname' : 'odate'); return; }
  saveDraft();
  const todo = sendSlots().filter((i) => !stateOf(i).same), lacks = (v) => v.isText ? !v.full.trim() : v.isNew && !v.body.trim();
  const at = todo.find((i) => versesOf(i).some(lacks));
  if (at !== undefined) {
    if (at !== S.service) openSlot(at);
    const v = S.verses.find(lacks);
    S.openId = v.id; S.tried = v.isText ? '비어 있는 주제를 적거나 지워 주세요.' : '새번역에 체크한 구절의 본문을 넣어 주세요.';
    drawSend('#list textarea'); return;
  }
  S.sending = true; S.removed = null; S.openId = null; S.note = ''; S.done = S.done.filter((d) => d.wait);
  drawSend();
  app.inert = true;   // 보내는 동안에는 고치지 못하게
  try {
    if (navigator.onLine === false) throw new Error(BAD_NET);
    for (const i of todo) {
      const x = S.slots[i], list = versesOf(i), verses = pack(list);
      const r = await call('saveVerses', { date: x.date, service: x.service.trim(), verses });
      S.sent[keyOf(x)] = { count: r.count, verses };
      S.drafts[draftKey(i)] = { date: x.date, service: x.service, base: r.count, verses: list };
      S.done.push({ name: dayText(x.date) + ' ' + x.service.trim(), list, wait: true });   // 뒤의 예배가 실패해도 다시 시도한 뒤 함께 보여 준다
    }
    S.done.forEach((d) => { d.wait = false; });
    S.view = 'sent'; S.batch = [];
    saveDraft();
  } catch (e) {
    S.failed = navigator.onLine === false || !e.message || /Network|HTTP|연결/i.test(e.message) ? BAD_NET : '잠시 뒤 다시 눌러 주세요.';
  }
  S.sending = false;
  app.inert = false;
  drawSend();
}
function moveBy(i, by) { const [v] = S.verses.splice(i, 1); S.verses.splice(i + by, 0, v); S.removed = null; saveDraft(); }

// 손잡이를 누른 채 끌기: 끄는 줄은 그대로 두고 다른 줄을 앞뒤로 옮긴다 (끄는 줄을 떼면 터치가 끊김)
function startDrag(li, e) {
  e.preventDefault();
  const list = li.parentElement, scroller = list.parentElement, id = e.pointerId;
  let y = e.clientY, raf;
  li.classList.add('drag');
  const step = () => {
    const box = scroller.getBoundingClientRect();
    if (y > box.bottom - 60) scroller.scrollTop += 8; else if (y < box.top + 60) scroller.scrollTop -= 8;
    for (let p; (p = li.previousElementSibling) && y < mid(p);) li.after(p);
    for (let n; (n = li.nextElementSibling) && y > mid(n);) li.before(n);
    raf = requestAnimationFrame(step);
  };
  const mid = (el) => { const r = el.getBoundingClientRect(); return r.top + r.height / 2; };
  const move = (ev) => { if (ev.pointerId === id) y = ev.clientY; };
  const end = (ev) => {
    if (ev.pointerId !== id) return;
    cancelAnimationFrame(raf);
    ['pointermove', 'pointerup', 'pointercancel'].forEach((t, i) => window.removeEventListener(t, i ? end : move));
    const ids = [...list.children].map((x) => +x.dataset.id);
    S.verses.sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id));
    S.removed = null;
    saveDraft(); drawSend();
  };
  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', end);
  window.addEventListener('pointercancel', end);
  raf = requestAnimationFrame(step);
}

function bindSend() {
  app.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-act]');
    if (!b) return;
    const act = b.dataset.act, li = b.closest('li[data-id]'), i = li ? S.verses.findIndex((v) => v.id === +li.dataset.id) : -1, v = S.verses[i];
    if (act === 'grab') return;
    if (act === 'send') { send(); return; }
    if (act === 'add') { const many = S.text.trim().includes('\n'); addTyped(); drawSend(S.openId && !S.error ? '#list textarea' : S.error || !many ? 'verse' : null); return; }
    if (act === 'fix') { S.text = S.text.replace(S.fix.from, S.fix.to); addTyped(); }
    if (act === 'slot') { if (+b.dataset.i === S.service) return; saveDraft(); openSlot(+b.dataset.i); }
    if (act === 'edit') S.view = 'form';
    if (act === 'toggle') { S.openId = S.openId === v.id ? null : v.id; S.tried = ''; }
    if (act === 'remove') { S.removed = { v, i }; S.verses.splice(i, 1); S.tried = ''; saveDraft(); }
    if (act === 'undo') { S.verses.splice(S.removed.i, 0, S.removed.v); S.removed = null; saveDraft(); }
    if (act === 'up') moveBy(i, -1);
    if (act === 'down') moveBy(i, 1);
    drawSend(act === 'toggle' && S.openId ? '#list textarea' : null);
  });
  app.addEventListener('pointerdown', (e) => {
    const g = e.target.closest('[data-act=grab]');
    if (g && e.isPrimary && !e.button) startDrag(g.closest('li'), e);
  });
  // 글자를 치는 동안에는 화면을 다시 그리지 않는다 (한글 조합이 끊기지 않게)
  app.addEventListener('input', (e) => {
    const t = e.target;
    if (t.id === 'verse') { S.text = t.value; fitVerse(); if (S.error) { S.error = ''; S.fix = null; document.getElementById('error').textContent = ''; const f = app.querySelector('[data-act=fix]'); if (f) f.remove(); } }
    else if (t.id === 'oname') slot().service = t.value;
    else if (t.dataset.act === 'body') {
      const li = t.closest('li'), v = S.verses.find((x) => x.id === +li.dataset.id);
      if (v.isText) v.full = t.value; else v.body = t.value;
      saveDraft();
      const need = li.querySelector('.need'); if (need) need.hidden = !!v.body.trim();
    }
    drawButton();
  });
  app.addEventListener('change', (e) => {
    const t = e.target;
    if (t.id === 'newOn' || t.id === 'bigOn') S[t.id] = t.checked;
    else if (t.id === 'odate' || t.id === 'oname') {
      if (t.id === 'odate') slot().date = t.value;
      const sent = sentNow();
      if (sent && !S.verses.length) S.verses = unpack(sent.verses);
      saveDraft();
      // 누르던 버튼이 사라지지 않게 클릭이 끝난 뒤 다시 그린다
      setTimeout(() => { if (S.view === 'form' && !S.sending) drawSend(document.activeElement && document.activeElement.id); }, 250);
    } else if (t.dataset.act === 'isNew') {
      S.verses.find((x) => x.id === +t.closest('li').dataset.id).isNew = t.checked;
      S.tried = ''; saveDraft(); drawSend();
    } else if (t.dataset.act === 'big') {
      S.verses.find((x) => x.id === +t.closest('li').dataset.id).big = t.checked;
      saveDraft(); drawSend();
    }
  });
  app.addEventListener('keydown', (e) => {
    if (e.target.id === 'verse' && e.key === 'Enter' && !e.isComposing) { e.preventDefault(); addTyped(); drawSend(S.openId && !S.error ? '#list textarea' : 'verse'); }
  });
  // 며칠 열어 둔 화면은 날짜가 지났을 수 있어 다시 불러온다 (적던 내용은 보관됨)
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && S.loadedAt && Date.now() - S.loadedAt > 6 * 3600e3 && !S.sending && !S.text.trim()) startSend();
  });
}

/* ---------- 받은 목록 ---------- */
const L = { data: [], cur: null, busy: false, error: '', rev: 0, ask: '', gone: null };
const ORDER = ['주일 오전예배', '주일 오후예배', '수요예배'];

// 하단자막은 한 줄(42자 안팎)씩 고르게 나눈다
function oneLine(text) {
  const words = text.split(/\s+/), out = [];
  let left = Math.ceil(text.length / 42), rest = text.length, line = '';
  words.forEach((w) => {
    const goal = rest / left, next = line ? line + ' ' + w : w;
    if (line && (next.length > 43 || (left > 1 && next.length - goal > goal - line.length))) { out.push(line); rest -= line.length + 1; left = Math.max(1, left - 1); line = w; }
    else line = next;
  });
  out.push(line);
  return out;
}
function whenText(at) {
  const [d, t] = at.split(' ');
  if (!t) return '';
  const [h, m] = t.split(':').map(Number);
  return dayText(d, true) + ' ' + (h < 12 ? '오전 ' : '오후 ') + (h % 12 || 12) + ':' + String(m).padStart(2, '0');
}
const state = (g) => g.done === g.count ? 'done' : g.count > 1 ? 'changed' : 'new';
const TAG = { done: ['PPT에 넣음', 'gray'], changed: ['바뀜', 'red'], new: ['새로 옴', 'red'] };
const isFull = (g, v) => v.version === '주제' ? false : v.ref in g.picks ? g.picks[v.ref] : v.full;
const verName = (v) => v.ref + (v.version === '새번역' ? ' (새번역)' : '');

function changes(g) {
  if (!g.before) return [];
  const old = g.before, now = g.verses, out = [];
  const added = now.filter((v) => !old.some((o) => o.ref === v.ref)), gone = old.filter((o) => !now.some((v) => v.ref === o.ref));
  const body = now.filter((v) => old.some((o) => o.ref === v.ref) && !old.some((o) => o.ref === v.ref && o.text === v.text && o.version === v.version));
  if (added.length) out.push('추가: ' + added.map((v) => v.ref).join(', '));
  if (gone.length) out.push('삭제: ' + gone.map((v) => v.ref).join(', '));
  if (body.length) out.push('본문이나 번역 바뀜: ' + body.map((v) => v.ref).join(', '));
  const cap = now.filter((v) => old.some((o) => o.ref === v.ref) && !old.some((o) => o.ref === v.ref && o.full === v.full));
  if (cap.length) out.push('자막 모양 바뀜: ' + cap.map((v) => v.ref).join(', '));
  const kept = (a, b) => a.filter((v) => b.some((o) => o.ref === v.ref)).map((v) => v.ref).join();
  if (kept(now, old) !== kept(old, now)) out.push('순서가 바뀜');
  return out;
}
async function startList(quiet) {
  if (quiet !== true) waitScreen('불러오는 중입니다');
  const rev = L.rev;
  try {
    const data = await call('loadList');
    if (rev !== L.rev) return;   // 불러오는 사이에 표시를 눌렀으면 그쪽이 맞다
    L.data = data; L.error = '';
  }
  catch (e) {
    if (quiet !== true) { waitScreen('불러오지 못했습니다. ' + BAD_NET, startList); return; }
    L.error = '새로 불러오지 못했습니다. ' + BAD_NET;
  }
  drawList();
}
const find = () => L.data.find((g) => g.date + '|' + g.service === L.cur);
function drawList() {
  const old = app.querySelector('.scroll'), at = old && old.dataset.cur === String(L.cur) ? old.scrollTop : 0, g = L.cur && find();
  const err = L.error ? '<p class="err" role="alert">' + esc(L.error) + '</p>' : '';
  if (g) {
    const st = state(g), diff = st === 'changed' ? changes(g) : [], oldRefs = (g.before || g.verses).map((v) => v.ref);
    app.innerHTML = '<div class="bar"><button data-act="back" aria-label="목록으로"><svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><path d="M16 5 L8 13 L16 21" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div><h1>' + esc(g.service) + '</h1><p>' + dayText(g.date, true) + ', 자막 ' + g.verses.length + '개</p></div></div>'
      + '<div class="scroll detail" data-cur="' + esc(L.cur) + '">'
      + (st === 'changed' ? '<div class="box red"><b>' + esc(whenText(g.at)) + '에 바뀌었습니다</b>' + diff.map((d) => '<div>' + esc(d) + '</div>').join('') + '</div>' : '')
      + (g.verses.length ? '' : '<p class="wait">목사님이 자막을 모두 지웠습니다.</p>')
      + g.verses.map((v, i) => {
        const full = isFull(g, v), text = v.version === '주제' ? v.ref : v.text.replace(/\s+/g, ' ');
        return '<section>' + (st === 'changed' && !oldRefs.includes(v.ref) ? '<span class="tag red">새로 추가</span>' : '')
          + '<div class="row"><h2>' + (v.version === '주제' ? '' : (i + 1) + '. ') + esc(v.ref) + '</h2><span class="plain" style="flex:none;font-size:16px">' + esc(v.version) + '</span></div>'
          + (v.version === '주제' ? '' : '<div class="two">' + ['하단자막', '전체자막'].map((n, k) => '<button class="pick" data-act="style" data-ref="' + esc(v.ref) + '" data-full="' + k + '" aria-pressed="' + (!!k === full) + '">' + n + '</button>').join('') + '</div>')
          + (text ? (full ? [text] : oneLine(text)).map((p) => '<div class="cap' + (full ? ' full' : '') + '">' + (v.version === '주제' ? '' : '<i>' + esc(verName(v)) + '</i>') + '<div>' + esc(p) + '</div></div>').join('')
            : '<p class="plain">본문은 PPT를 만들 때 성경에서 찾아 넣습니다.</p>') + '</section>';
      }).join('') + '<button class="small del' + (L.ask === L.cur ? ' sure' : '') + '" data-act="remove"' + (L.busy ? ' disabled' : '') + '>' + (L.ask === L.cur ? '한 번 더 누르면 삭제합니다' : '이 자막 삭제') + '</button>'
      + '</div><div class="foot">' + err
      + (st === 'done' ? '<div class="row" role="status" style="min-height:64px;font-size:20px"><span>PPT에 넣었습니다</span><button class="small" data-act="undone">되돌리기</button></div>'
        : '<button class="main" data-act="done"' + (L.busy ? ' disabled' : '') + '>' + (g.done ? 'PPT에 다시 넣음으로 표시' : 'PPT에 넣음으로 표시') + '</button>') + '</div>';
  } else {
    L.cur = null;
    const open = L.data.filter((x) => state(x) !== 'done');
    const rank = (x) => { const i = ORDER.indexOf(x.service); return i < 0 ? 9 : i; };
    app.innerHTML = '<div class="scroll" data-cur="null"><div class="top"><div class="brand">설교참고자막</div><h1>'
      + (!L.data.length ? '아직 받은 자막이 없습니다' : open.some((x) => state(x) === 'new') ? '새로 온 자막이 있습니다' : open.length ? '바뀐 자막이 있습니다' : '모두 PPT에 넣었습니다')
      + '</h1><div class="pushrow">' + pushHtml() + '<button class="small" data-act="reload">새로 불러오기</button></div>'
      + (L.gone ? '<div class="row" role="status"><span>' + esc(dayText(L.gone.date, true) + ' ' + L.gone.service) + ' 자막을 삭제했습니다</span><button class="small" data-act="restore">되돌리기</button></div>' : '') + err + '</div>'
      + [...new Set(L.data.map((x) => x.date))].map((d) => '<section><h2>' + dayText(d, true) + '</h2>'
        + L.data.filter((x) => x.date === d).sort((a, b) => rank(a) - rank(b)).map((x) => {
          const t = TAG[state(x)];
          return '<button class="item" data-act="open" data-key="' + esc(x.date + '|' + x.service) + '"><span class="row" style="width:100%"><span>' + esc(x.service) + '</span><span class="tag ' + t[1] + '">' + t[0] + '</span></span><span class="refs">'
            + esc(x.verses.map((v) => v.ref).join(' / ') || '자막을 모두 지움') + '</span><span class="plain" style="font-size:16px">' + esc(whenText(x.at)) + (x.count > 1 ? ' 바뀜' : ' 받음') + '</span></button>';
        }).join('') + '</section>').join('') + '<div style="height:24px"></div></div>';
  }
  app.querySelector('.scroll').scrollTop = at;
}
// 화면을 먼저 바꾸고 저장한다. 저장하지 못하면 원래대로
async function saveMark(change, name, ...args) {
  const g = find(), keep = { done: g.done, picks: g.picks };
  change(g); L.rev++; L.busy = true; L.error = ''; drawList();
  try { await call(name, g.date, g.service, ...args); }
  catch (e) { Object.assign(g, keep); L.error = '저장하지 못했습니다. ' + BAD_NET; }
  L.rev++; L.busy = false; drawList();
}
// 알림: 이 휴대폰을 등록하면 새 자막이 올 때 알려 준다 (값은 Firebase의 공개 설정)
const FB = { apiKey: 'AIzaSyCKiv26OPDhsnv2zmxvqv5KouqS7vLtRSA', projectId: 'sermon-subtitle', messagingSenderId: '1049857893154', appId: '1:1049857893154:web:d9da873bd21943bac23b7b' };
const VAPID = 'BJJ7_Obx5xEQb_I1bWpLdflvOU_rv4wx1qwvNzePvhSoiqW96rbMfh_wCxaqwKaCudPRQ879xtABfXR82ZNMDU0';
const P = { busy: false, on: false, msg: '' };
const canPush = () => 'serviceWorker' in navigator && 'Notification' in window && 'PushManager' in window;
// 알림을 허용한 휴대폰은 다시 열면 바로 '알림 받는 중'으로 보이고, 뒤에서 조용히 다시 등록한다
if (canPush()) P.on = Notification.permission === 'granted';
function pushHtml() {
  if (!canPush()) return '<span class="plain">이 브라우저는 알림을 받을 수 없습니다.</span>';
  return '<button class="small" data-act="push"' + (P.busy ? ' disabled' : '') + '>' + (P.busy ? '알림 등록 중' : P.on ? '알림 받는 중' : '알림 받기') + '</button>'
    + (P.msg ? '<span class="plain" role="status" style="flex-basis:100%">' + esc(P.msg) + '</span>' : '');
}
async function registerPush() {
  await navigator.serviceWorker.register('sw.js', { scope: './list.html' });
  const sw = await navigator.serviceWorker.ready;
  const base = 'https://www.gstatic.com/firebasejs/13.5.1/';
  const [{ initializeApp, getApps }, m] = await Promise.all([import(base + 'firebase-app.js'), import(base + 'firebase-messaging.js')]);
  const fb = getApps()[0] || initializeApp(FB);
  const token = await m.getToken(m.getMessaging(fb), { vapidKey: VAPID, serviceWorkerRegistration: sw });
  if (!token) throw new Error('no token');
  await call('registerPush', token);
}
async function enablePush() {
  if (P.busy) return;
  P.busy = true; P.msg = ''; drawList();
  try {
    if (await Notification.requestPermission() !== 'granted') P.msg = '알림이 차단되어 있습니다. 휴대폰 설정에서 이 앱의 알림을 허용해 주세요.';
    else { await registerPush(); P.on = true; P.msg = '이 휴대폰으로 알려 드립니다.'; }
  } catch (e) { P.on = false; P.msg = '알림을 등록하지 못했습니다. 잠시 뒤 다시 눌러 주세요.'; console.log(e); }
  P.busy = false; drawList();
}
// 이미 허용한 휴대폰은 열 때마다 조용히 다시 등록한다 (등록값이 바뀔 수 있음)
function resumePush() {
  if (canPush() && Notification.permission === 'granted') registerPush().then(() => { P.on = true; }, (e) => { console.log(e); P.on = false; P.msg = '알림 연결을 확인하지 못했습니다. 알림 받기를 다시 눌러 주세요.'; })
    .then(() => { if (L.cur === null) drawList(); });
}

// 삭제와 되돌리기는 저장된 뒤에 화면을 바꾼다
async function removeGroup(g, count) {
  L.busy = true; L.ask = ''; L.error = ''; L.rev++; drawList();
  try {
    await call('setRemoved', g.date, g.service, count);
    L.rev++;
    if (count) { L.data = L.data.filter((x) => x.date !== g.date || x.service !== g.service); L.gone = g; L.cur = null; }
    else { L.data = [...L.data, g].sort((a, b) => b.date.localeCompare(a.date)); L.gone = null; }
  } catch (e) { L.error = (count ? '삭제하지 못했습니다. ' : '되돌리지 못했습니다. ') + BAD_NET; }
  L.busy = false; drawList();
}

function bindList() {
  app.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-act]');
    if (!b) return;
    const act = b.dataset.act;
    if (act !== 'remove') L.ask = '';
    if (act === 'reload') { L.gone = null; startList(); return; }
    if (act === 'push') { enablePush(); return; }
    if (act === 'open') { L.cur = b.dataset.key; L.error = ''; drawList(); return; }
    if (act === 'back') { L.cur = null; L.error = ''; drawList(); return; }
    if (L.busy) return;
    if (act === 'restore') { removeGroup(L.gone, 0); return; }
    const g = find(), ref = b.dataset.ref, full = b.dataset.full === '1';
    if (act === 'remove') { if (L.ask === L.cur) removeGroup(g, g.count); else { L.ask = L.cur; drawList(); } return; }
    if (act === 'done') saveMark((x) => { x.done = x.count; }, 'setDone', g.count);
    if (act === 'undone') saveMark((x) => { x.done = 0; }, 'setDone', 0);
    if (act === 'style' && isFull(g, g.verses.find((v) => v.ref === ref)) !== full) saveMark((x) => { x.picks = { ...x.picks, [ref]: full }; }, 'setFull', ref, full);
  });
  const refresh = () => { if (!document.hidden && !L.busy) startList(true); };
  document.addEventListener('visibilitychange', refresh);
  setInterval(refresh, 120000);
}

if (!STORE) waitScreen('받으신 링크를 다시 눌러 열어 주세요.');
else if (PAGE === 'list') { bindList(); startList().then(resumePush); } else { bindSend(); startSend(); }
