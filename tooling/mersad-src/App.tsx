import React from 'react';
import data from './data.json';
import pg from './pages.json';

const CAIRO = 2 * 3600 * 1000;
const AR = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
const MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const num = (n: number | string) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '٬').replace(/\d/g, (d) => AR[+d]);
const hm = (ms: number) => { const d = new Date(ms + CAIRO); return num(`${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')}`); };
const dayhm = (ms: number) => { const d = new Date(ms + CAIRO); return `${num(d.getUTCDate())} ${MONTHS[d.getUTCMonth()]} ${hm(ms)}`; };


type Node = { id: string; name: string; state: 'live' | 'off' | 'unk'; sector: string; x: number; y: number; sub?: string };
const ytN = (((pg as any).yt || {}).videos || []).length;
const nodes: Node[] = [
    { id: 'mirsad', name: 'مرصد الاقتصادية', state: 'live', sector: 'الصفحات', x: 50, y: 7 },
    { id: 'mahalla', name: 'توقيت المحلة', state: 'live', sector: 'الصفحات', x: 84, y: 20 },
    { id: 'btw', name: 'By the way', state: 'live', sector: 'الصفحات', x: 84, y: 40 },
    { id: 'mp', name: 'النائب أحمد بلال البرلسي', state: 'live', sector: 'الصفحات', x: 84, y: 60 },
    { id: 'party_gharbia', name: 'حزب التجمع بالغربية', state: 'live', sector: 'الصفحات', x: 84, y: 80 },
    { id: 'g1', name: 'المحلة الكبرى وناسها', state: 'off', sector: 'الجروبات', x: 82, y: 94 },
    { id: 'g2', name: 'جروب حزب التجمع بالغربية', state: 'off', sector: 'الجروبات', x: 50, y: 94 },
    { id: 'g3', name: 'جروب مكتب النائب أحمد بلال البرلسي', state: 'off', sector: 'الجروبات', x: 18, y: 94 },
    { id: 'app', name: 'تطبيق مرصد الاقتصادية', state: 'unk', sector: 'المنتجات', sub: 'لا قياس بعد', x: 16, y: 62 },
    { id: 'yt', name: 'قناة يوتيوب مرصد الاقتصادية', state: ytN ? 'live' : 'unk', sector: 'المنتجات', sub: ytN ? num(ytN) + ' فيديو' : undefined, x: 16, y: 40 },
    { id: 'web', name: 'منصة مرصد الاقتصادية – نسخة الويب', state: 'live', sector: 'المنتجات', x: 16, y: 18 },
];
const openEnt = (id: string) => { window.dispatchEvent(new CustomEvent('ent', { detail: id })); setTimeout(() => { const e = document.getElementById('entities'); if (e) e.scrollIntoView({ behavior: 'smooth' }); }, 60); };
const stLabel = { live: 'متصل', off: 'غير متاح', unk: 'غير معروف' };

const sumP = (f: (x: (typeof pg.pages)[number]) => number) => pg.pages.reduce((a, x) => a + f(x), 0);
const tiles = [
    { k: 'المنصات', v: num(11), s: '٥ صفحات و٣ جروبات و٣ منتجات' },
    { k: 'بيانات حقيقية', v: num(7), s: '٥ صفحات والقناة والموقع' },
    { k: 'متابعو الصفحات', v: num(sumP((x) => x.followers)), s: 'مجموع ٥ صفحات' },
    { k: 'تفاعل ٢٨ يوم', v: num(sumP((x) => x.eng28)), s: 'مجموع ٥ صفحات' },
    { k: 'مشاهدات ٢٨ يوم', v: num(sumP((x) => x.views28)), s: 'مجموع ٥ صفحات' },
    { k: 'أخبار الموقع', v: num(data.published), s: `في الانتظار ${num(data.queued)}` },
];

const modules = [
    ['١', 'مركز القيادة', 'المرحلة ١', 'on', 'مبني: خريطة ١١ كيان ومؤشرات حقيقية'],
    ['٢', 'المنصات والحسابات', 'المرحلة ١', 'part', 'جزئي: الصفحات الخمس ببيانات ميتا. الجروبات والتطبيق والأدوار غير متاحة'],
    ['٣', 'غرفة الأخبار', 'المرحلة ١', 'on', 'مبني: فرز ومراجعة. الموافقة على النشر تتم في إدارة الموقع لا هنا'],
    ['٤', 'النشر والجدولة', 'المرحلة ٢', 'part', 'جزئي: طابور وسجل وخريطة أوقات النشر. الجدولة الفعلية خارج اللوحة (لا خادم)'],
    ['٥', 'التحليلات', 'المرحلة ٢', 'on', 'مبني للصفحات مع مقارنة بينها. ينقص: مشتركو يوتيوب ومدة المشاهدة، وتفاصيل الجمهور من ميتا'],
    ['٦', 'الجمهور والتفاعل', 'المرحلة ٢', 'part', 'جزئي: التعليقات المحفوظة. الرسائل الخاصة والرد من اللوحة غير متاحين'],
    ['٧', 'المهام والتنبيهات', 'المرحلة ٢', 'on', 'مبني من الإشارات الفعلية. المهام اليدوية في مركز قيادة الأنشطة'],
    ['٨', 'استوديو التصميم والوسائط', 'المرحلة ٣', 'part', 'جزئي: مكتبة وسائط فعلية. المسودات في الجلسة فقط ولا تصميم'],
    ['٩', 'الأرشيف', 'المرحلة ٢', 'on', 'مبني للأخبار. أرشيف الصور والفيديو غير متاح (لا تخزين)'],
    ['١٠', 'بلاغات المحلة', 'المرحلة ٣', 'part', 'جزئي: تعليقات الجمهور وأخبار المحلة. لا قناة استقبال بلاغات بعد'],
    ['١١', 'الأمان والصلاحيات', 'المرحلة ٢', 'part', 'جزئي: المطبق فعلا معروض. المصادقة المتعددة والأدوار والجلسات غير متاحة'],
];

const unavailable = [
    ['الجروبات', 'لا توجد قراءة للجروبات بعد'],
    ['تطبيق مرصد الاقتصادية', 'لا يوجد قياس للنشاط داخله حاليا'],
    ['زيارات الموقع', 'لا يوجد مصدر قياس مفعّل'],
    ['قيد المراجعة', 'لا يوجد سجل مراجعة مخزّن'],
    ['جدولة فيسبوك', 'لا قراءة للجدولة في واجهة ميتا المتاحة'],
    ['أعضاء الجروبات وأفضل أوقات النشر المؤكدة', 'العينة صغيرة، وتتأكد بعد أسبوعين من التجميع'],
];

function Ring() {
    const total = data.published + data.queued || 1;
    const pub = (data.published / total) * 100;
    return <div className="mcc-ring" style={{ background: `conic-gradient(#d9a93a 0 ${pub}%, #26385f ${pub}% 100%)` }}><div><b>{num(data.published)}</b><span>آخر دورة</span></div></div>;
}


const NA = 'غير متاح';
const pdate = (t: string) => `${num(+t.slice(8, 10))} ${MONTHS[+t.slice(5, 7) - 1]} ${num(t.slice(11))}`;
const TYPE_AR: Record<string, string> = { added_video: 'فيديو', added_photos: 'صور', link: 'رابط', status: 'نص', album: 'ألبوم', shared_story: 'مشاركة', mobile_status_update: 'نص' };

function Spark({ v, color }: { v: number[]; color: string }) {
    if (!v.length) return <span className="mcc-src">{NA}</span>;
    const mx = Math.max(...v, 1);
    return <svg viewBox="0 0 100 28" className="mcc-spark" preserveAspectRatio="none" aria-hidden="true"><polyline fill="none" stroke={color} strokeWidth="1.6" points={v.map((y, i) => `${(i / Math.max(v.length - 1, 1)) * 100},${27 - (y / mx) * 25}`).join(' ')} /></svg>;
}


const csvText = (rows: (string | number)[][]) => '\ufeff' + rows.map((r) => r.map((c) => '"' + String(c).replace(/"/g, '""') + '"').join(',')).join('\r\n');

function Export({ name, rows, label }: { name: string; rows: (string | number)[][]; label: string }) {
    const [open, setOpen] = React.useState(false);
    const text = csvText(rows);
    return <div className="mcc-exp">
        <a className="mcc-btn" download={name} href={'data:text/csv;charset=utf-8,' + encodeURIComponent(text)}>{label}</a>
        <button className="mcc-btn mcc-ghost" onClick={() => setOpen(!open)}>{open ? 'إخفاء النص' : 'إظهار CSV'}</button>
        {open && <textarea readOnly className="mcc-ta" rows={6} value={text} onFocus={(e) => e.currentTarget.select()} />}
    </div>;
}

const KIND_AR: Record<string, string> = { all: 'الكل', site: 'الموقع', fb: 'فيسبوك', admin: 'إدارة' };
const dshort = (ms: number) => { const d = new Date(ms + CAIRO); return `${num(d.getUTCDate())}/${num(d.getUTCMonth() + 1)} ${hm(ms)}`; };
const cdt = (ms: number) => { const d = new Date(ms + CAIRO); return `${d.toISOString().slice(0, 10)} ${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')}`; };

function Publishing() {
    const b = (pg as any).pub;
    const [f, setF] = React.useState('all');
    if (!b) return null;
    const s = b.site || {};
    const log = (b.log as any[]).filter((e) => f === 'all' || e.kind === f);
    const chRows: (string | number)[][] = [['القناة', 'النوع', 'آخر نشر', '٢٤ ساعة', '٧ أيام'], ...(b.channels as any[]).map((c) => [c.name, c.type, c.last ? cdt(c.last) : NA, c.h24, c.d7])];
    return <>
        <section className="mcc-card">
            <h2>لوحة النشر</h2>
            <p className="mcc-src">المصدر: سجل الموقع وواجهة ميتا Graph، لقطة {pdate(pg.generated_cairo)}.</p>
            <div className="mcc-tiles">
                <div className="mcc-tile"><span>منشور على الموقع</span><b>{num(s.published ?? 0)}</b><em>منها {num(s.admin ?? 0)} بإشراف بشري</em></div>
                <div className="mcc-tile"><span>مسودات</span><b>{num(s.drafts ?? 0)}</b><em>لم تُنشر بعد</em></div>
                <div className="mcc-tile"><span>مجدول</span><b>{num(s.scheduled ?? 0)}</b><em>لا جدولة مفعّلة على الموقع</em></div>
                <div className="mcc-tile"><span>نُشر آخر ٢٤ ساعة</span><b>{num(s.h24 ?? 0)}</b><em>الموقع فقط</em></div>
            </div>
            <div className="mcc-tbl">
                <div className="mcc-tr mcc-tr4 mcc-th"><span>القناة</span><span>آخر نشر</span><span>٢٤ ساعة</span><span>٧ أيام</span></div>
                {(b.channels as any[]).map((c) => <div key={c.key} className="mcc-tr mcc-tr4"><span>{c.name}<em className="mcc-ch">{c.type}</em></span><span>{c.last ? dshort(c.last) : NA}</span><span>{num(c.h24)}</span><span>{num(c.d7)}</span></div>)}
            </div>
            <p className="mcc-src">عدّاد فيسبوك من آخر ٢٠ منشورا لكل صفحة. عدّاد الموقع من سجل الأخبار.</p>
            <Export name="mersad-channels.csv" label="تنزيل القنوات CSV" rows={chRows} />
        </section>

        <section className="mcc-card">
            <h2>قائمة الانتظار</h2>
            {(b.drafts as any[]).length ? <ul className="mcc-feed mcc-log">{(b.drafts as any[]).map((d, i) => <li key={i}><span className="mcc-time">{dayhm(d.at)}</span><div><b>مسودة · {d.by === 'admin' ? 'بشرية' : 'آلية'}</b>{d.t}</div></li>)}</ul> : <p className="mcc-src">لا مسودات محفوظة.</p>}
            <div className="mcc-kv"><span>منشورات مجدولة على الموقع</span><em>{num(s.scheduled ?? 0)}</em></div>
            <div className="mcc-kv"><span>منشورات مجدولة على فيسبوك</span><em>{NA}</em></div>
            <div className="mcc-kv"><span>قيد المراجعة</span><em>{NA}</em></div>
            <p className="mcc-src">النشر من الموقع لا يخرج قبل موافقة بشرية على الأخبار.</p>
        </section>

        <section className="mcc-card">
            <h2>سجل التغييرات</h2>
            <div className="mcc-tabs">{['all', 'site', 'fb', 'admin'].map((k) => <button key={k} className={f === k ? 'on' : ''} onClick={() => setF(k)}>{KIND_AR[k]}</button>)}</div>
            <ul className="mcc-feed mcc-log">{log.map((e, i) => <li key={i}><span className="mcc-time">{dayhm(e.at)}</span><div><b>{e.ch}</b>{e.u ? <a href={e.u} target="_blank" rel="noreferrer">{e.act}</a> : e.act}</div></li>)}</ul>
            <Export name="mersad-changelog.csv" label="تنزيل السجل CSV" rows={[['الوقت', 'القناة', 'النوع', 'الحدث'], ...log.map((e) => [cdt(e.at), e.ch, KIND_AR[e.kind] || e.kind, e.act])]} />
        </section>
    </>;
}


function PublishHeat() {
    const b = (pg as any).pub;
    if (!b || !b.posts) return null;
    const days = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];
    const bands = ['١٢–٤ ص', '٤–٨ ص', '٨–١٢ ظ', '١٢–٤ م', '٤–٨ م', '٨–١٢ م'];
    const g: number[][] = days.map(() => bands.map(() => 0));
    let tot = 0;
    (b.posts as any[]).forEach((p) => {
        const m = /^(\d+)-(\d+)-(\d+) (\d+):/.exec(p.t || ''); if (!m) return;
        const dow = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])).getUTCDay();
        g[dow][Math.floor(+m[4] / 4)]++; tot++;
    });
    const mx = Math.max(1, ...g.flat());
    return <section className="mcc-card">
        <h2>خريطة أوقات النشر</h2>
        <p className="mcc-src">عدد المنشورات الفعلية على الصفحات الخمس ({num(tot)} منشور محفوظ) حسب اليوم وفترة اليوم بتوقيت القاهرة. المصدر: ميتا Graph. الأوقات المقترحة تحتاج عينة أكبر.</p>
        <div className="mcc-heat" style={{ gridTemplateColumns: 'auto repeat(6, 1fr)' }}>
            <span />{bands.map((x) => <small key={x}>{x}</small>)}
            {days.map((d, i) => <React.Fragment key={d}><small>{d}</small>{g[i].map((n, j) => <i key={j} style={{ background: n ? `rgba(217,169,58,${0.15 + 0.85 * n / mx})` : 'transparent' }}>{n ? num(n) : ''}</i>)}</React.Fragment>)}
        </div>
    </section>;
}

function Newsroom() {
    const b = (pg as any).pub || {};
    const news = (b.news || []) as any[];
    const cats = Object.entries((b.cats || {}) as Record<string, number>).sort((a, c) => c[1] - a[1]).slice(0, 6);
    const [q, setQ] = React.useState('');
    const [c, setC] = React.useState('الكل');
    const list = news.filter((n) => (c === 'الكل' || n.c === c) && (!q.trim() || (n.t || '').includes(q.trim())));
    const s = b.site || {};
    return <section className="mcc-card">
        <h2>غرفة الأخبار</h2>
        <p className="mcc-src">أحدث {num(news.length)} خبر من سجل الموقع، لقطة {pdate(pg.generated_cairo)}.</p>
        <div className="mcc-tiles">
            <div className="mcc-tile"><span>إجمالي الأخبار</span><b>{num(s.published ?? 0)}</b><em>في السجل</em></div>
            <div className="mcc-tile"><span>عاجل ٢٤ ساعة</span><b>{num(b.urgent24 ?? 0)}</b><em>تصنيف عاجل</em></div>
            <div className="mcc-tile"><span>مسودات</span><b>{num(s.drafts ?? 0)}</b><em>بانتظار النشر</em></div>
            <div className="mcc-tile"><span>نُشر ٢٤ ساعة</span><b>{num(s.h24 ?? 0)}</b><em>كل الأقسام</em></div>
        </div>
        <input className="mcc-in" placeholder="ابحث في العناوين" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="mcc-tabs">
            <button className={c === 'الكل' ? 'on' : ''} onClick={() => setC('الكل')}>الكل</button>
            {cats.map(([n]) => <button key={n} className={c === n ? 'on' : ''} onClick={() => setC(n)}>{n}</button>)}
        </div>
        <ul className="mcc-feed mcc-log">{list.slice(0, 40).map((n, i) => <li key={i}><span className="mcc-time">{dshort(n.a)}</span><div>{n.t}<small className="mcc-meta">{n.c} · {n.s === 'published' ? 'منشور' : 'مسودة'} · {n.b === 'admin' ? 'بشري' : 'آلي'}</small></div></li>)}</ul>
        {!list.length && <p className="mcc-src">لا نتائج مطابقة.</p>}
        <Export name="mersad-newsroom.csv" label="تنزيل النتائج CSV" rows={[['الوقت', 'القسم', 'الحالة', 'العنوان'], ...list.map((n) => [cdt(n.a), n.c, n.s, n.t])]} />
    </section>;
}

function Triage() {
    const t = (((pg as any).pub?.triage) || []) as any[];
    const [k, setK] = React.useState(t.length ? t[0].k : '');
    if (!t.length) return null;
    const x = t.find((p) => p.k === k) || t[0];
    const total = t.reduce((a, p) => a + p.c.length, 0);
    const fu = (pg.pages.find((p) => p.key === x.k) as any)?.profile?.follow_up ?? 0;
    return <section className="mcc-card">
        <h2>الجمهور والتفاعل</h2>
        <p className="mcc-src">تعليقات محفوظة بلا رد، {num(total)} في القائمة. المصدر: واجهة ميتا Graph.</p>
        <div className="mcc-tabs">{t.map((p) => <button key={p.k} className={p.k === k ? 'on' : ''} onClick={() => setK(p.k)}>{p.name.length > 16 ? p.name.slice(0, 14) + '…' : p.name}</button>)}</div>
        <div className="mcc-kv"><span>بلا رد على هذه الصفحة</span><em>{num(fu)}</em></div>
        <ul className="mcc-top">{x.c.map((c: any, i: number) => <li key={i}><span className="mcc-cm">«{c.m}»</span><span>{pdate(c.t)}{c.l ? ' · إعجابات ' + num(c.l) : ''}</span></li>)}</ul>
        {!x.c.length && <p className="mcc-src">لا تعليقات معلّقة على هذه الصفحة.</p>}
        <Export name="mersad-comments.csv" label="تنزيل التعليقات CSV" rows={[['الصفحة', 'التعليق', 'الإعجابات', 'التاريخ'], ...x.c.map((c: any) => [x.name, c.m, c.l, c.t])]} />
    </section>;
}


const SORTS: [string, string][] = [['eng', 'تفاعل'], ['r', 'تفاعلات'], ['c', 'تعليقات'], ['s', 'مشاركات'], ['t', 'الأحدث']];

function PostAnalytics() {
    const b = (pg as any).pub || {};
    const rows = (b.posts || []) as any[];
    const [srt, setSrt] = React.useState('eng');
    const [pk, setPk] = React.useState('all');
    const eng = (p: any) => (p.r || 0) + (p.c || 0) * 2 + (p.s || 0) * 3;
    const list = rows.filter((p) => pk === 'all' || p.k === pk).sort((a, b2) => srt === 't' ? String(b2.t || '').localeCompare(String(a.t || '')) : srt === 'eng' ? eng(b2) - eng(a) : (b2[srt] || 0) - (a[srt] || 0));
    const top = list.slice(0, 25);
    return <section className="mcc-card">
        <h2>تحليلات المنشورات</h2>
        <p className="mcc-src">{num(rows.length)} منشورا من آخر لقطة. الترتيب حسب {SORTS.find((x) => x[0] === srt)?.[1]}. التفاعل = تفاعلات + تعليقات×٢ + مشاركات×٣.</p>
        <div className="mcc-tabs">{SORTS.map(([k, t]) => <button key={k} className={srt === k ? 'on' : ''} onClick={() => setSrt(k)}>{t}</button>)}</div>
        <div className="mcc-tabs">{['all', ...pg.pages.map((p) => p.key)].map((k) => <button key={k} className={pk === k ? 'on' : ''} onClick={() => setPk(k)}>{k === 'all' ? 'كل الصفحات' : (pg.pages.find((p) => p.key === k)?.name.slice(0, 10) || k)}</button>)}</div>
        <ul className="mcc-top">{top.map((p, i) => <li key={i}>{p.u ? <a href={p.u} target="_blank" rel="noreferrer">{p.m || 'بدون نص'}</a> : <span className="mcc-cm">{p.m || 'بدون نص'}</span>}<span>{p.n.slice(0, 18)} · {pdate(p.t)} · تفاعلات {num(p.r)} · تعليقات {num(p.c)} · مشاركات {num(p.s)}</span></li>)}</ul>
        <Export name="mersad-posts.csv" label="تنزيل المنشورات CSV" rows={[['الصفحة', 'التاريخ', 'النص', 'تفاعلات', 'تعليقات', 'مشاركات', 'رابط'], ...list.map((p) => [p.n, p.t, p.m, p.r, p.c, p.s, p.u])]} />
    </section>;
}


const DKEY = 'mcc-drafts-v1';
const loadDrafts = () => { try { return JSON.parse(localStorage.getItem(DKEY) || '[]'); } catch (e) { return []; } };

function Studio() {
    const [title, setTitle] = React.useState('');
    const [body, setBody] = React.useState('');
    const [page, setPage] = React.useState(pg.pages[0].key);
    const [tags, setTags] = React.useState('');
    const [drafts, setDrafts] = React.useState<any[]>(loadDrafts);
    const [note, setNote] = React.useState('');
    const words = body.trim() ? body.trim().split(/\s+/).length : 0;
    const store = (d: any[]) => { setDrafts(d); try { localStorage.setItem(DKEY, JSON.stringify(d)); return true; } catch (e) { return false; } };
    const save = () => {
        if (!title.trim() && !body.trim()) { setNote('اكتب عنوانا أو نصا أولا'); return; }
        const ok = store([{ id: Date.now(), t: title, b: body, p: page, g: tags, at: Date.now() }, ...drafts].slice(0, 50));
        setNote(ok ? 'حُفظت المسودة' : 'حُفظت في هذه الجلسة. الحفظ الدائم غير متاح في هذا العرض، فنزّلها أو انسخها.');
    };
    const copy = async (txt: string) => { try { await navigator.clipboard.writeText(txt); setNote('تم النسخ'); } catch (e) { setNote('النسخ محجوب هنا، حدد النص وانسخه يدويا'); } };
    const load = (d: any) => { setTitle(d.t); setBody(d.b); setPage(d.p); setTags(d.g); setNote('حُمّلت المسودة'); };
    const drop = (e: React.DragEvent) => {
        e.preventDefault();
        const f = e.dataTransfer.files && e.dataTransfer.files[0];
        if (!f) return;
        if (!/\.(txt|md|csv)$/i.test(f.name)) { setNote('السحب يقبل ملفات نصية فقط الآن'); return; }
        const r = new FileReader();
        r.onload = () => { setBody(String(r.result || '')); setNote('حُمّل النص من ' + f.name); };
        r.readAsText(f);
    };
    return <section className="mcc-card">
        <h2>استوديو المحتوى</h2>
        <p className="mcc-src">تحرير مسودات على جهازك. لا ينشر شيء من هنا، والنشر يبقى بموافقتك على الكلام.</p>
        <input className="mcc-in" placeholder="العنوان" value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea className="mcc-ta" rows={7} placeholder="نص الخبر. اسحب ملفا نصيا هنا لإدراجه." value={body} onChange={(e) => setBody(e.target.value)} onDrop={drop} onDragOver={(e) => e.preventDefault()} />
        <div className="mcc-kv"><span>كلمات / حروف</span><em>{num(words)} / {num(body.length)}</em></div>
        <select className="mcc-in" value={page} onChange={(e) => setPage(e.target.value)}>{pg.pages.map((x) => <option key={x.key} value={x.key}>{x.name}</option>)}</select>
        <input className="mcc-in" placeholder="وسوم مفصولة بفاصلة" value={tags} onChange={(e) => setTags(e.target.value)} />
        <div className="mcc-exp">
            <button className="mcc-btn" onClick={save}>حفظ مسودة</button>
            <button className="mcc-btn mcc-ghost" onClick={() => copy((title ? title + '\n\n' : '') + body)}>نسخ النص</button>
            <button className="mcc-btn mcc-ghost" onClick={() => { const a = document.createElement('a'); a.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent((title ? title + '\n\n' : '') + body); a.download = (title || 'draft').slice(0, 40) + '.txt'; a.click(); }}>تنزيل المسودة</button>
            <button className="mcc-btn mcc-ghost" onClick={() => { setTitle(''); setBody(''); setTags(''); setNote(''); }}>مسح</button>
        </div>
        {note && <p className="mcc-src">{note}</p>}
        <h3>مسوداتك ({num(drafts.length)})</h3>
        {drafts.length ? <ul className="mcc-top">{drafts.map((d) => <li key={d.id}><a href="#" onClick={(e) => { e.preventDefault(); load(d); }}>{d.t || 'بدون عنوان'}</a><span>{pdate(cdt(d.at))} · {pg.pages.find((x) => x.key === d.p)?.name || ''}</span><span className="mcc-exp"><button className="mcc-btn mcc-ghost" onClick={() => load(d)}>تحميل</button><button className="mcc-btn mcc-ghost" onClick={() => store(drafts.filter((x) => x.id !== d.id))}>حذف</button></span></li>)}</ul> : <p className="mcc-src">لا مسودات بعد.</p>}
        <div className="mcc-kv"><span>مكتبة الوسائط (صور، فيديو، صوت)</span><em>{NA}</em></div>
        <div className="mcc-kv"><span>مساعد التحرير والصياغة الآلي</span><em>{NA}</em></div>
        <p className="mcc-src">المساعد الآلي يحتاج مفتاح نموذج، وقاعدة المشروع تمنع أي مفتاح داخل المتصفح. مكتبة الوسائط تحتاج مساحة تخزين على خادم، وليست متاحة الآن.</p>
    </section>;
}

function Archive() {
    const b = (pg as any).pub || {};
    const news = (b.news || []) as any[];
    const posts = (b.posts || []) as any[];
    const [q, setQ] = React.useState('');
    const all = [
        ...news.map((n) => ({ t: n.t || '', at: n.a || 0, src: 'الموقع', cat: n.c || '', u: '' })),
        ...posts.map((x) => ({ t: x.m || 'بدون نص', at: pms(x.t), src: x.n || '', cat: 'فيسبوك', u: x.u || '' })),
    ].sort((a, c) => c.at - a.at);
    const norm = (t: string) => t.replace(/\s+/g, ' ').trim();
    const seen: Record<string, number> = {};
    all.forEach((x) => { const k = norm(x.t).slice(0, 60); seen[k] = (seen[k] || 0) + 1; });
    const dupes = Object.values(seen).filter((n) => n > 1).length;
    const list = q.trim() ? all.filter((x) => x.t.includes(q.trim())) : all;
    return <section className="mcc-card">
        <h2>الأرشيف</h2>
        <p className="mcc-src">{num(all.length)} عنصرا (أخبار الموقع ومنشورات الصفحات). البحث في النصوص المتاحة فقط.</p>
        <div className="mcc-tiles">
            <div className="mcc-tile"><span>أخبار مؤرشفة</span><b>{num(news.length)}</b><em>أحدث ١٥٠</em></div>
            <div className="mcc-tile"><span>منشورات مؤرشفة</span><b>{num(posts.length)}</b><em>آخر ٢٠ لكل صفحة</em></div>
            <div className="mcc-tile"><span>عناوين مكررة</span><b>{num(dupes)}</b><em>تشابه في أول ٦٠ حرفا</em></div>
            <div className="mcc-tile"><span>صور وفيديو ومستندات</span><b>—</b><em>{NA}</em></div>
        </div>
        <input className="mcc-in" placeholder="بحث في الأرشيف" value={q} onChange={(e) => setQ(e.target.value)} />
        <ul className="mcc-top">{list.slice(0, 30).map((x, i) => <li key={i}>{x.u ? <a href={x.u} target="_blank" rel="noreferrer">{x.t}</a> : <span className="mcc-cm">{x.t}</span>}<span>{x.src} · {pdate(cdt(x.at))} · {x.cat}</span></li>)}</ul>
        {!list.length && <p className="mcc-src">لا نتائج.</p>}
        <Export name="mersad-archive.csv" label="تنزيل الأرشيف CSV" rows={[['النص', 'المصدر', 'التاريخ', 'القسم', 'الرابط'], ...list.map((x) => [x.t, x.src, cdt(x.at), x.cat, x.u])]} />
        <p className="mcc-src">أرشيف الصور والفيديو والمستندات غير متاح: لا مساحة تخزين على خادم بعد.</p>
    </section>;
}


const NAV: [string, string][] = [['الرئيسية', ''], ['النشر', 'لوحة النشر'], ['غرفة الأخبار', 'غرفة الأخبار'], ['مرصد الاقتصادية', 'مرصد الاقتصادية'], ['الاستوديو', 'استوديو المحتوى'], ['الأرشيف', 'الأرشيف'], ['الجمهور', 'الجمهور والتفاعل'], ['المنشورات', 'تحليلات المنشورات'], ['الملفات', 'ملف كل صفحة'], ['التنبيهات', 'التنبيهات'], ['المهام', 'المهام'], ['الأمان', 'الأمان والصلاحيات'], ['التحليلات', 'تحليلات الصفحات']];

function Nav({ light, onLight }: { light: boolean; onLight: () => void }) {
    const [q, setQ] = React.useState('');
    const b = (pg as any).pub || {};
    const go = (h: string) => {
        if (!h) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
        const s = [...document.querySelectorAll('section')].find((x) => x.querySelector('h2') && x.querySelector('h2').textContent.includes(h));
        if (s) s.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    const results = React.useMemo(() => {
        const t = q.trim();
        if (t.length < 2) return [] as any[];
        const out: any[] = [];
        ((b.news || []) as any[]).forEach((n) => { if ((n.t || '').includes(t)) out.push({ k: 'خبر', t: n.t, h: 'غرفة الأخبار' }); });
        ((b.posts || []) as any[]).forEach((p) => { if ((p.m || '').includes(t)) out.push({ k: 'منشور', t: p.m, h: 'تحليلات المنشورات' }); });
        ((b.triage || []) as any[]).forEach((p) => { (p.c || []).forEach((c: any) => { if ((c.m || '').includes(t)) out.push({ k: 'تعليق', t: c.m, h: 'الجمهور والتفاعل' }); }); });
        loadDrafts().forEach((d: any) => { if (((d.t || '') + ' ' + (d.b || '')).includes(t)) out.push({ k: 'مسودة', t: d.t || 'بدون عنوان', h: 'استوديو المحتوى' }); });
        return out.slice(0, 10);
    }, [q]);
    return <div className="mcc-nav">
        <div className="mcc-chips">
            {NAV.map(([label, h]) => <button key={label} onClick={() => go(h)}>{label}</button>)}
            <button onClick={onLight}>{light ? 'الوضع الليلي' : 'الوضع الفاتح'}</button>
            <button onClick={() => window.print()}>طباعة / PDF</button>
        </div>
        <input className="mcc-in" placeholder="بحث شامل: خبر، منشور، تعليق، مسودة" value={q} onChange={(e) => setQ(e.target.value)} />
        {results.length > 0 && <div className="mcc-res">{results.map((r, i) => <button key={i} onClick={() => { go(r.h); setQ(''); }}><em>{r.k}</em>{r.t}</button>)}</div>}
    </div>;
}

const YT_SLOTS: [string, string, string, string][] = [
    ['٩:٠٠ ص', 'صباح الاقتصاد (يوميا)', 'الذهب عالميا وسعر الدولار مقابل الجنيه، وحساب الذهب بالجنيه مع وسمه «محسوب»', 'حي: سعر الذهب وأسعار الصرف'],
    ['١:٠٠ م', 'مراجعة الدولار والجنيه (يوميا)', 'مقارنة ٣ مصادر مستقلة لسعر الصرف والفروق بينها', 'حي: ٣ مصادر صرف'],
    ['٥:٠٠ م', 'موضوع اليوم (يتغير بحسب اليوم)', 'سبت: البترول · أحد: المعادن · اثنين: الزراعة والقمح · ثلاثاء: بيتكوين · أربعاء: شرح مبسط · خميس: ملخص الأسواق · جمعة: لا شيء', 'شهري (FRED) أو حي، ويوسم «متوسط شهري» مع الشهر'],
    ['٩:٠٠ م', 'ختام اليوم (يوميا)', 'الذهب والدولار في الإغلاق، مع الفرق عن صباح اليوم', 'حي: مقارنة بلقطة الصباح'],
    ['٨:٠٠ م جمعة', 'حصاد الأسبوع (أسبوعيا)', 'أبرز حركة للذهب والدولار خلال الأسبوع، فيديو أطول', 'حي، من لقطات الأسبوع'],
];
const YT_RULES = [
    'لا نشر كل ساعة: الأرقام الحية الوحيدة هي الذهب والصرف وبيتكوين، والبقية شهرية، وتكرار فيديوهات متشابهة قد تعتبره يوتيوب سبام',
    'لا فيديو بلا رقم حقيقي جديد: لو لم يتغير الرقم ولم يصدر بيان شهري جديد يُلغى الموضوع أو يتحول إلى شرح مبسط',
    'كل رقم بمصدره ووقته؛ المحسوب يوسم «محسوب» وليس سعر الصاغة؛ ما لا مصدر له «غير متاح»',
    'لا توصيات شراء أو بيع ولا توقعات',
    'عنوان ووصف وصورة مصغرة مختلفة لكل فيديو',
];

function YouTube() {
    const y = ((pg as any).yt || {}) as any;
    const vs = (y.videos || []) as any[];
    return <section className="mcc-card">
        <h2>مرصد الاقتصادية</h2>
        <p className="mcc-src">قناة «{y.channel || NA}» من خلاصة القناة العامة، لقطة {pdate(pg.generated_cairo)}. الأرقام كما تعرضها يوتيوب.</p>
        <div className="mcc-tiles">
            <div className="mcc-tile"><span>فيديوهات في الخلاصة</span><b>{num(vs.length)}</b><em>آخر ١٥ فيديو كحد أقصى</em></div>
            <div className="mcc-tile"><span>آخر فيديو</span><b>{vs[0] ? dshort(vs[0].at) : NA}</b><em>بتوقيت القاهرة</em></div>
            <div className="mcc-tile"><span>مشاهدات آخر فيديو</span><b>{vs[0] && vs[0].v != null ? num(vs[0].v) : NA}</b><em>من يوتيوب</em></div>
        </div>
        <h3>خطة النشر (بتوقيت القاهرة)</h3>
        <p className="mcc-src">٤ فيديوهات يوميا + حصاد أسبوعي. الجدول مبني على ما يتوفر له رقم حقيقي في منصة مرصد الاقتصادية.</p>
        <ul className="mcc-feed mcc-log">{YT_SLOTS.map(([t, n, d, src]) => <li key={t}><span className="mcc-time">{t}</span><div><b>{n}</b>{d}<small className="mcc-meta">{src}</small></div></li>)}</ul>
        <h3>قواعد الخطة</h3>
        <ul className="mcc-feed mcc-log">{YT_RULES.map((r, i) => <li key={i}><span className="mcc-time">{num(i + 1)}</span><div>{r}</div></li>)}</ul>
        <h3>آخر ما نُشر</h3>
        <ul className="mcc-feed mcc-log">{vs.map((v) => <li key={v.id}><span className="mcc-time">{dshort(v.at)}</span><div><a href={'https://www.youtube.com/watch?v=' + v.id} target="_blank" rel="noopener">{v.t}</a><small className="mcc-meta">{v.v != null ? num(v.v) + ' مشاهدة' : NA}</small></div></li>)}</ul>
        {!vs.length && <p className="mcc-src">لا فيديوهات في الخلاصة بعد. {NA}</p>}
        <p className="mcc-src">مقصد القناة: <a href={y.url} target="_blank" rel="noopener">{String(y.url || '').replace(/^https?:\/\/(www\.)?youtube\.com\//, '')}</a></p>
        <p className="mcc-src"><a href={y.url} target="_blank" rel="noopener">فتح القناة</a> · <a href={y.platform} target="_blank" rel="noopener">منصة مرصد الاقتصادية (خاص)</a> · الفيديوهات تظهر تلقائيا في باب «فيديو» بالموقع بعد نشرها (قيد المراجعة).</p>
    </section>;
}

const YG_PHASES: [string, string][] = [
    ['١–٣٠ يوم: الانتظام', 'نشر الخانات اليومية كما في الخطة دون انقطاع، وتجربة صيغ مختلفة للعنوان والصورة المصغرة، وتسجيل كل فيديو في السجل.'],
    ['٣١–٦٠ يوم: تثبيت الأفضل', 'مراجعة أفضل ٣ وأضعف ٣ فيديوهات، وتكرار الصيغ الأعلى مشاهدة، وإيقاف الصيغ الأضعف.'],
    ['٦١–٩٠ يوم: الشرح الأسبوعي وShorts', 'فيديو شرح طويل كل أسبوع من بيانات حقيقية، مع ٢–٣ مقاطع Shorts عمودية من كل فيديو.'],
];
const YG_REVIEW = ['المشاهدات لكل فيديو', 'متوسط مدة المشاهدة', 'نسبة النقر على الصورة المصغرة', 'مشتركون جدد لكل فيديو', 'أفضل ٣ فيديوهات وأضعف ٣', 'قرار الشهر: ماذا نكرر وماذا نوقف'];
const YG_PROD = ['رقم حقيقي جديد بمصدره ووقته', 'السكربت يذكر المصدر والوقت، ويوسم المحسوب «محسوب»', 'لا توصيات بيع أو شراء ولا توقعات', 'صوت واضح ولقطات من المنصة ببيانات موثقة', 'عنوان ووصف وصورة مصغرة جديدة', 'بعد النشر: تسجيله في السجل واستخراج ٢–٣ Shorts'];
const YG_STD = [
    ['العنوان', 'الرقم أو السؤال أولا، بالعربية البسيطة، بلا مبالغة أو وعود. ويختم باسم القناة'],
    ['الوصف', 'سطر يلخص الفيديو، ثم الأرقام ومصادرها وأوقاتها، ثم رابط القناة. ويوضح ما هو «محسوب»'],
    ['الوسوم', 'خمسة إلى ثمانية وسوم دقيقة: الذهب، الدولار والجنيه، الاقتصاد المصري، واسم القناة'],
    ['الصورة المصغرة', 'نص كبير قصير بالأبيض والذهبي على الكحلي، رقم واحد واضح، نفس هوية القناة'],
];
function YTGrowth() {
    const y = ((pg as any).yt || {}) as any;
    const vs = (y.videos || []) as any[];
    return <section className="mcc-card">
        <h2>نمو قناة يوتيوب</h2>
        <p className="mcc-src">خطة ٩٠ يوما وقواعد الجودة. الأرقام من خلاصة القناة العامة. أرقام الأداء العميقة تحتاج ربط YouTube Analytics ({NA} الآن).</p>
        <h3>خطة ٩٠ يوما</h3>
        <ul className="mcc-feed mcc-log">{YG_PHASES.map(([a, b]) => <li key={a}><span className="mcc-time">مرحلة</span><div><b>{a}</b>{b}</div></li>)}</ul>
        <h3>مراجعة شهرية</h3>
        <ul className="mcc-un">{YG_REVIEW.map((r) => <li key={r}>{r} <em>{NA}: يحتاج ربط YouTube Analytics</em></li>)}</ul>
        <h3>سجل الفيديوهات</h3>
        <ul className="mcc-feed mcc-log">{vs.map((v) => <li key={v.id}><span className="mcc-time">{dshort(v.at)}</span><div><a href={'https://www.youtube.com/watch?v=' + v.id} target="_blank" rel="noopener">{v.t}</a><small className="mcc-meta">الأرقام المستخدمة ومصدرها: {NA} في السجل الآلي، تُسجل عند النشر</small></div></li>)}</ul>
        {!vs.length && <p className="mcc-src">{NA}</p>}
        <h3>مخزون Shorts</h3>
        <p className="mcc-src">٢–٣ مقاطع عمودية من كل فيديو. عدد المقاطع المنشورة حتى الآن: {NA} (لا قراءة لها).</p>
        <h3>قائمة الإنتاج لكل فيديو</h3>
        <ul className="mcc-un">{YG_PROD.map((r) => <li key={r}>{r}</li>)}</ul>
        <h3>معايير العنوان والوصف والوسوم والصورة</h3>
        {YG_STD.map(([a, b]) => <div className="mcc-kv" key={a}><span>{a}</span><em>{b}</em></div>)}
        <h3>قاعدة</h3>
        <p className="mcc-src"><b>لا رقم حقيقي جديد، لا فيديو.</b></p>
        <h3>حالة تحقيق الدخل</h3>
        <div className="mcc-kv"><span>المشتركون (من YouTube Studio، بحسب صاحب القناة)</span><em>٤</em></div>
        <div className="mcc-kv"><span>المشاهدات آخر ٢٨ يوماً</span><em>٢٠٣</em></div>
        <div className="mcc-kv"><span>عدد الفيديوهات</span><em>٢</em></div>
        <div className="mcc-kv"><span>الشريحة الأولى (دعم المعجبين)</span><em>٥٠٠ مشترك + ٣ رفعات خلال ٩٠ يوماً + ٣٬٠٠٠ ساعة مشاهدة، أو ٣ ملايين مشاهدة Shorts</em></div>
        <div className="mcc-kv"><span>الشريحة الثانية (الإعلانات)</span><em>١٬٠٠٠ مشترك + ٤٬٠٠٠ ساعة مشاهدة، أو ١٠ ملايين مشاهدة Shorts</em></div>
        <div className="mcc-kv"><span>الدخل</span><em>{NA}: لا أرقام دخل</em></div>
    </section>;
}

function Security() {
    const b = (pg as any).pub || {};
    const ok: [string, string][] = [
        ['تشفير بيانات الصفحات في المستودع العام', 'AES-256-GCM بمفتاح من PBKDF2'],
        ['مفتاح التشفير', 'في الخزنة، لا في المتصفح ولا في الكود'],
        ['مفاتيح واجهات API', 'لا يوجد أي مفتاح في الواجهة'],
        ['وصول هذه اللوحة', 'ملف خاص، لا رابط عام'],
        ['نسخ احتياطي', 'إعادة بناء كل ٥ دقائق ومستودع git'],
        ['سجل تدقيق', 'سجل إدارة الموقع وسجل التغييرات'],
    ];
    const na: [string, string][] = [
        ['مصادقة متعددة العوامل', 'لا خادم مصادقة بعد'],
        ['صلاحيات حسب الدور', 'ميتا لا تتيح قراءة الأدوار'],
        ['إدارة الجلسات وإلغاء الصلاحيات', 'لا خادم جلسات'],
        ['تسجيل محاولات الدخول', 'لا نقطة دخول خاصة بنا'],
        ['حماية واجهات API خاصة', 'لا واجهة خلفية منشورة'],
    ];
    const audit = ((b.log || []) as any[]).filter((e) => e.kind === 'admin').slice(0, 12);
    return <section className="mcc-card">
        <h2>الأمان والصلاحيات</h2>
        <p className="mcc-src">حالة فعلية لما هو مطبق، وما لا يوجد له مصدر. لا شارات شكلية.</p>
        <ul className="mcc-svc">{ok.map(([a, c]) => <li key={a}><i className="ok" />{a}<em>{c}</em></li>)}</ul>
        <ul className="mcc-svc">{na.map(([a, c]) => <li key={a}><i className="unk" />{a}<em>{c}</em></li>)}</ul>
        <h3>سجل التدقيق</h3>
        {audit.length ? <ul className="mcc-feed mcc-log">{audit.map((e, i) => <li key={i}><span className="mcc-time">{dayhm(e.at)}</span><div><b>{e.ch}</b>{e.act}</div></li>)}</ul> : <p className="mcc-src">{NA}</p>}
    </section>;
}

function Profiles({ fixed }: { fixed?: string }) {
    const [k0, setK] = React.useState(pg.pages[0].key);
    const k = fixed || k0;
    const x: any = pg.pages.find((p) => p.key === k) || pg.pages[0];
    const f = x.profile;
    const ctotal = Object.values(f.types as Record<string, number>).reduce((a, b) => a + b, 0) || 1;
    return <section className="mcc-card mcc-prof">
        <h2>{fixed ? 'ملف الصفحة' : 'ملف كل صفحة'}</h2>
        <p className="mcc-src">{fixed ? '' : 'اختر الصفحة. '}المصدر: واجهة ميتا Graph، لقطة {pdate(pg.generated_cairo)}.</p>
        {!fixed && <div className="mcc-tabs" role="tablist">
            {pg.pages.map((p) => <button key={p.key} role="tab" aria-selected={p.key === k} className={p.key === k ? 'on' : ''} onClick={() => setK(p.key)}>{p.name.length > 18 ? p.name.slice(0, 16) + '…' : p.name}</button>)}
        </div>}
        <div className="mcc-pf-head"><b>{x.name}</b><a href={f.url} target="_blank" rel="noreferrer">فتح الصفحة على فيسبوك</a></div>
        <h3>الهوية والإعدادات</h3>
        <div className="mcc-kv"><span>رقم الصفحة</span><em dir="ltr">{f.id}</em></div>
        <div className="mcc-kv"><span>الوصف والهوية البصرية</span><em>{NA}</em></div>
        <div className="mcc-kv"><span>الحسابات والصلاحيات (أدمن، محرر)</span><em>{NA}</em></div>
        <div className="mcc-kv"><span>روابط الربط</span><em>واجهة ميتا Graph متصلة</em></div>
        <h3>الأداء</h3>
        <div className="mcc-kv"><span>المتابعون</span><em>{num(x.followers)}</em></div>
        <div className="mcc-kv"><span>تفاعل ٢٨ يوم</span><em>{num(x.eng28)}</em></div>
        <div className="mcc-kv"><span>مشاهدات ٢٨ يوم</span><em>{num(x.views28)}</em></div>
        <div className="mcc-kv"><span>زيارات الصفحة ٢٨ يوم</span><em>{num(x.visits28)}</em></div>
        <div className="mcc-kv"><span>بوستات ١٤ يوم</span><em>{num(x.posts14)}</em></div>
        <div className="mcc-kv"><span>أفضل ساعة نشر (عينة {num(x.best_hour_posts ?? 0)})</span><em>{x.best_hour == null ? NA : num(x.best_hour) + ':٠٠'}</em></div>
        <p className="mcc-lab">المشاهدات يوميا آخر ٢٨ يوم</p><Spark v={f.views_series} color="#d9a93a" />
        <h3>الجمهور</h3>
        <div className="mcc-kv"><span>متابعون جدد ٢٨ يوم</span><em>{num(x.follows28)}</em></div>
        <p className="mcc-lab">المتابعون الجدد يوميا</p><Spark v={f.follows_series} color="#6fd0a0" />
        <div className="mcc-kv"><span>العمر والنوع والمدن</span><em>{NA}</em></div>
        <h3>أنواع المحتوى (آخر {num(ctotal)} بوست)</h3>
        <ul className="mcc-mix">{Object.entries(f.types as Record<string, number>).map(([t, n]) => <li key={t}><span>{TYPE_AR[t] || t || 'أخرى'}</span><i style={{ width: `${(n / ctotal) * 100}%` }} /><em>{num(n)}</em></li>)}</ul>
        <h3>أقوى البوستات</h3>
        <ul className="mcc-top">{f.top.map((p: any) => <li key={p.u || p.t}><a href={p.u} target="_blank" rel="noreferrer">{p.m || 'بدون نص'}</a><span>{pdate(p.t)} · تفاعلات {num(p.r)} · تعليقات {num(p.c)} · مشاركات {num(p.s)}</span></li>)}</ul>
        <h3>الرسائل والتعليقات</h3>
        <div className="mcc-kv"><span>تعليقات محفوظة بدون رد</span><em>{num(f.follow_up)}</em></div>
        {f.follow_top.map((c: any) => <p key={c.t + c.m} className="mcc-cm">«{c.m}» <small>{pdate(c.t)} · إعجابات {num(c.l)}</small></p>)}
        <div className="mcc-kv"><span>الرسائل الخاصة</span><em>{NA}</em></div>
        <h3>سجل النشاط</h3>
        <ul className="mcc-feed">{f.activity.map((p: any) => <li key={p.t + p.m}><span className="mcc-time">{pdate(p.t)}</span><div><a href={p.u} target="_blank" rel="noreferrer">{p.m || 'بدون نص'}</a></div></li>)}</ul>
    </section>;
}


const pms = (t: string) => Date.parse(`${t.replace(' ', 'T')}:00+02:00`);

function signals(id: string): { tasks: string[]; alerts: string[]; ok: boolean } {
    const now = pms(pg.generated_cairo);
    const hrs = (t: number) => Math.floor((now - t) / 3600000);
    const tasks: string[] = [], alerts: string[] = [];
    const p: any = pg.pages.find((x) => x.key === id);
    const b: any = (pg as any).pub || {};
    if (p) {
        const f = p.profile;
        if (f.follow_up > 0) tasks.push('الرد على ' + num(f.follow_up) + ' تعليق محفوظ بلا رد');
        const last = f.activity && f.activity[0] ? pms(f.activity[0].t) : 0;
        if (last && hrs(last) >= 24) alerts.push('لا نشر منذ ' + num(hrs(last)) + ' ساعة');
        const vs: number[] = f.views_series || [];
        const a = vs.slice(-7).reduce((x, y) => x + y, 0), c = vs.slice(-14, -7).reduce((x, y) => x + y, 0);
        if (c > 0 && a < c * 0.5) alerts.push('مشاهدات آخر ٧ أيام ' + num(a) + ' مقابل ' + num(c) + ' قبلها: هبوط أكثر من النصف');
        if (c > 0 && a > c * 1.5) alerts.push('فرصة: مشاهدات آخر ٧ أيام ' + num(a) + ' مقابل ' + num(c) + ' قبلها: ارتفاع');
        if (c === 0 && a > 0) alerts.push('فرصة: مشاهدات آخر ٧ أيام ' + num(a) + ' ولم تكن هناك مشاهدات في الأسبوع قبلها');
        return { tasks, alerts, ok: true };
    }
    if (id === 'yt') {
        const vs = (((pg as any).yt || {}).videos || []) as any[];
        if (vs[0]) { const h = hrs(vs[0].at); if (h >= 12) alerts.push('آخر فيديو منذ ' + num(h) + ' ساعة، والخطة ٤ فيديوهات يوميا'); }
        else alerts.push('لا فيديوهات في الخلاصة');
        return { tasks, alerts, ok: true };
    }
    if (id === 'web') {
        const st = b.site || {};
        if (st.drafts > 0) tasks.push('مراجعة ' + num(st.drafts) + ' مسودة');
        if (data.sources_total > data.sources_ok) alerts.push(num(data.sources_total - data.sources_ok) + ' مصدر أخبار لا يعمل من ' + num(data.sources_total));
        if (b.urgent24 > 0) alerts.push(num(b.urgent24) + ' خبر عاجل خلال ٢٤ ساعة');
        return { tasks, alerts, ok: true };
    }
    return { tasks, alerts, ok: false };
}
function Signals({ id }: { id: string }) {
    const r = signals(id);
    if (!r.ok) return <><h3>المهام والتنبيهات</h3><div className="mcc-kv"><span>المهام والتنبيهات</span><em>{NA}</em></div></>;
    return <><h3>المهام والتنبيهات (من البيانات الفعلية)</h3>
        {r.tasks.length ? <ul className="mcc-feed mcc-log">{r.tasks.map((t) => <li key={t}><span className="mcc-time">مهمة</span><div>{t}</div></li>)}</ul> : <div className="mcc-kv"><span>مهام مفتوحة</span><em>لا شيء الآن</em></div>}
        {r.alerts.length ? <ul className="mcc-feed mcc-log">{r.alerts.map((t) => <li key={t}><span className="mcc-time">تنبيه</span><div>{t}</div></li>)}</ul> : <div className="mcc-kv"><span>تنبيهات وفرص</span><em>لا شيء الآن</em></div>}
    </>;
}

function Entities() {
    const [id, setId] = React.useState('mirsad');
    React.useEffect(() => { const h = (e: any) => setId(e.detail); window.addEventListener('ent', h); return () => window.removeEventListener('ent', h); }, []);
    const n = nodes.find((x) => x.id === id) || nodes[0];
    const isPage = pg.pages.some((p) => p.key === id);
    const y = ((pg as any).yt || {}) as any;
    const vs = (y.videos || []) as any[];
    const st: any = ((pg as any).pub || {}).site || {};
    const kv = (a: string, b: string) => <div className="mcc-kv" key={a}><span>{a}</span><em>{b}</em></div>;
    const rel: Record<string, string> = {
        yt: 'تظهر فيديوهاتها تلقائيا في باب «مرصد الاقتصادية» بالموقع والتطبيق، وخطة نشرها في قسم القناة أدناه',
        web: 'يعرض أخبار المصادر، وفيه باب فيديو القناة، ويبني منه التطبيق',
        app: 'يحمل نفس صفحات الموقع داخل غلاف أندرويد، وكل تحديث للموقع يحتاج نسخة جديدة منه',
    };
    return <section className="mcc-card" id="entities">
        <h2>كيانات المنظومة (١١)</h2>
        <p className="mcc-src">اختر كيانا، أو اضغط عليه في الخريطة. كل كيان بلوحته: الأداء، المحتوى، الوصول، المهام، التنبيهات، العلاقات.</p>
        <div className="mcc-tabs" role="tablist">{nodes.map((x) => <button key={x.id} role="tab" aria-selected={x.id === id} className={x.id === id ? 'on' : ''} onClick={() => setId(x.id)}>{x.name.length > 16 ? x.name.slice(0, 14) + '…' : x.name}</button>)}</div>
        <div className="mcc-pf-head"><b>{n.name}</b><span className="mcc-src">{n.sector}، {n.sub || stLabel[n.state]}</span></div>
        {isPage ? <><Signals id={id} /><Profiles fixed={id} /></> : <>
            <h3>الأداء</h3>
            {id === 'yt' && <>{kv('فيديوهات في الخلاصة', num(vs.length))}{kv('آخر فيديو', vs[0] ? dshort(vs[0].at) : NA)}{kv('المشتركون ومدة المشاهدة', NA)}</>}
            {id === 'web' && <>{kv('أخبار منشورة', num(st.published ?? 0))}{kv('آخر ٢٤ ساعة', num(st.h24 ?? 0))}{kv('آخر ٧ أيام', num(st.d7 ?? 0))}{kv('مصادر تعمل', num(data.sources_ok) + ' من ' + num(data.sources_total))}{kv('الزوار والجلسات', NA)}</>}
            {id === 'app' && <>{kv('التحميلات والمستخدمون النشطون', NA)}{kv('نسخة التطبيق', 'الإصدار ' + num(5))}</>}
            {id.startsWith('g') && <>{kv('الأعضاء والنشاط', NA)}{kv('السبب', 'ميتا لا تتيح قراءة الجروبات عبر واجهتها العامة')}</>}
            <h3>المحتوى والنشر</h3>
            {id === 'yt' && <ul className="mcc-feed mcc-log">{vs.slice(0, 8).map((v) => <li key={v.id}><span className="mcc-time">{dshort(v.at)}</span><div><a href={'https://www.youtube.com/watch?v=' + v.id} target="_blank" rel="noopener">{v.t}</a></div></li>)}</ul>}
            {id === 'web' && <>{kv('مسودات', num(st.drafts ?? 0))}{kv('مجدول', num(st.scheduled ?? 0))}{kv('نشر آلي / يدوي', num(st.auto ?? 0) + ' / ' + num(st.admin ?? 0))}</>}
            {(id === 'app' || id.startsWith('g')) && kv('المحتوى والنشر', NA)}
            <h3>الوصول والتفاعل والنمو</h3>
            {id === 'yt' ? kv('المشاهدات والتفاعل', NA) : kv('الوصول والتفاعل والنمو', NA)}
            <Signals id={id} />
            <h3>العلاقات والتكامل</h3>
            <p className="mcc-src">{rel[id] || 'مرتبط بالصفحات المناظرة. غير مربوط بقراءة بيانات.'}</p>
            {id === 'yt' && <p className="mcc-src"><a href={y.url} target="_blank" rel="noopener">فتح القناة</a></p>}
        </>}
    </section>;
}

function Compare() {
    const rows = pg.pages.map((p: any) => ({ n: p.name.length > 22 ? p.name.slice(0, 20) + '…' : p.name, f: p.followers, g: p.follows28, e: p.eng28, v: p.views28, p: p.posts14, u: p.profile.follow_up }));
    const mxF = Math.max(1, ...rows.map((r) => r.f)), mxG = Math.max(1, ...rows.map((r) => r.g));
    return <section className="mcc-card">
        <h2>مقارنة الصفحات الخمس</h2>
        <p className="mcc-src">من ميتا Graph، لقطة {pdate(pg.generated_cairo)}. النمو = متابعون جدد ٢٨ يوم ÷ المتابعين.</p>
        {rows.map((r) => <div key={r.n} className="mcc-cmp">
            <b>{r.n}</b>
            <div className="mcc-bar"><i style={{ width: `${(r.f / mxF) * 100}%` }} /><span>متابعون {num(r.f)}</span></div>
            <div className="mcc-bar g"><i style={{ width: `${(r.g / mxG) * 100}%` }} /><span>جدد ٢٨ يوم {num(r.g)} ({r.f ? num(Math.round((r.g / r.f) * 1000) / 10) + '٪' : NA})</span></div>
            <small className="mcc-meta">تفاعل {num(r.e)} · مشاهدات {num(r.v)} · بوستات ١٤ يوم {num(r.p)} · تعليقات بلا رد {num(r.u)}</small>
        </div>)}
    </section>;
}

function MediaLib() {
    const m = ((pg as any).media || []) as any[];
    const y = ((((pg as any).yt || {}).videos || []) as any[]);
    return <section className="mcc-card">
        <h2>مكتبة الوسائط</h2>
        <p className="mcc-src">الملفات الفعلية المحفوظة في مستودع الموقع ({num(m.length)} صورة: شعارات وأغلفة) والصور المصغرة لفيديوهات القناة. لا رفع من هنا: الرفع الدائم يحتاج تخزينا خارج هذه اللوحة.</p>
        <div className="mcc-media">
            {y.slice(0, 6).map((v) => <a key={v.id} href={'https://www.youtube.com/watch?v=' + v.id} target="_blank" rel="noopener"><img loading="lazy" src={'https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg'} alt="" /><small>{v.t.slice(0, 30)}</small></a>)}
            {m.map((x) => <a key={x.n} href={x.u} target="_blank" rel="noopener"><img loading="lazy" src={x.u} alt="" /><small dir="ltr">{x.n.slice(0, 26)}</small></a>)}
        </div>
        {!m.length && !y.length && <p className="mcc-src">{NA}</p>}
    </section>;
}

function MahallaDesk() {
    const p: any = pg.pages.find((x) => x.key === 'mahalla');
    const b: any = (pg as any).pub || {};
    const news = ((b.news || []) as any[]).filter((n) => (n.t || '').includes('المحلة')).slice(0, 8);
    const tri: any = ((b.triage || []) as any[]).find((x) => x.k === 'mahalla');
    const cm = ((tri && tri.c) || []) as any[];
    return <section className="mcc-card">
        <h2>بلاغات المحلة</h2>
        <p className="mcc-src">لا توجد قناة استقبال بلاغات مستقلة بعد ({NA}). المتاح فعلا هو ما يكتبه الناس على صفحة «بتوقيت المحلة» وأخبار المحلة في الموقع.</p>
        {p && <div className="mcc-kv"><span>تعليقات الجمهور على الصفحة بلا رد</span><em>{num(p.profile.follow_up)}</em></div>}
        {p && <div className="mcc-kv"><span>متابعو الصفحة</span><em>{num(p.followers)}</em></div>}
        <h3>أحدث تعليقات الجمهور</h3>
        {cm.length ? <ul className="mcc-feed mcc-log">{cm.slice(0, 8).map((c, i) => <li key={i}><span className="mcc-time">{pdate(c.t)}</span><div>{c.m || NA}</div></li>)}</ul> : <p className="mcc-src">{NA}</p>}
        <h3>أخبار المحلة في الموقع</h3>
        {news.length ? <ul className="mcc-feed mcc-log">{news.map((n, i) => <li key={i}><span className="mcc-time">{dshort(n.a)}</span><div>{n.t}</div></li>)}</ul> : <p className="mcc-src">{NA}</p>}
    </section>;
}

function Alerts() {
    const b = (pg as any).pub || {};
    const now = Date.now();
    const A: { s: string; t: string; d: string }[] = [];
    const gms = Date.parse(`${pg.generated_cairo.replace(' ', 'T')}:00+02:00`);
    if (now - gms > 3 * 3600e3) A.push({ s: 'hi', t: 'بيانات الصفحات قديمة', d: `آخر لقطة ${pdate(pg.generated_cairo)}` });
    if (now - data.fb_updated > 3 * 3600e3) A.push({ s: 'lo', t: 'نسخة الموقع من بيانات فيسبوك أقدم', d: `آخر تحديث لها ${dayhm(data.fb_updated)}، والصفحات تُقرأ من بيانات الصفحات` });
    if (now - data.ss_at > 3600e3) A.push({ s: 'hi', t: 'مزامنة الموقع متأخرة', d: `آخر تشغيل ${dayhm(data.ss_at)}` });
    if (data.sources_bad.length) A.push({ s: 'hi', t: `${num(data.sources_bad.length)} مصدر متوقف`, d: (data.sources_bad as string[]).join('، ') });
    pg.pages.forEach((x) => {
        const fu = (x.profile as any).follow_up as number;
        if (fu > 0) A.push({ s: fu > 100 ? 'hi' : 'mid', t: `${x.name}: ${num(fu)} تعليق بدون رد`, d: 'من التعليقات المحفوظة في ميتا' });
        const act = (x.profile as any).activity as any[];
        const last = act.length ? pms(act[0].t) : 0;
        if (last && now - last > 48 * 3600e3) A.push({ s: 'mid', t: `${x.name}: لا منشورات جديدة`, d: `آخر منشور ${dayhm(last)}` });
    });
    const old = ((b.drafts as any[]) || []).filter((d) => now - d.at > 7 * 864e5);
    if (old.length) A.push({ s: 'mid', t: `${num(old.length)} مسودة أقدم من ٧ أيام`, d: 'راجعها أو احذفها' });
    const T = [
        ...pg.pages.filter((x) => (x.profile as any).follow_up > 0).map((x) => ({ t: `رد على ${num((x.profile as any).follow_up)} تعليق على ${x.name}`, g: 'تفاعل' })),
        ...(((b.drafts as any[]) || []).map((d) => ({ t: `راجع المسودة: ${d.t}`, g: 'نشر' }))),
    ];
    return <>
        <section className="mcc-card">
            <h2>التنبيهات</h2>
            <p className="mcc-src">محسوبة من البيانات الحالية، لا رسائل تقديرية. تتحدث مع كل بناء.</p>
            {A.length ? <ul className="mcc-al">{A.map((a, i) => <li key={i}><i className={a.s} /><div><b>{a.t}</b><span>{a.d}</span></div></li>)}</ul> : <p className="mcc-src">لا تنبيهات الآن.</p>}
        </section>
        <section className="mcc-card">
            <h2>المهام</h2>
            <p className="mcc-src">مهام مستخرجة من الإشارات الحقيقية. المسؤولون والأدوار: غير متاح، لا قراءة لهم في ميتا.</p>
            {T.length ? <ul className="mcc-tk">{T.map((t, i) => <li key={i}><em>{t.g}</em><span>{t.t}</span></li>)}</ul> : <p className="mcc-src">لا مهام مفتوحة.</p>}
            <Export name="mersad-tasks.csv" label="تنزيل المهام CSV" rows={[['المهمة', 'النوع'], ...T.map((t) => [t.t, t.g])]} />
        </section>
    </>;
}

export function App() {
    const ytUrl = (((pg as any).yt || {}).url || '') as string;
    const fbUrl: string = ((((pg as any).pages || []).find((x: any) => x.key === 'mirsad') || {}).profile || {}).url || '';
    const hnd = (u: string) => u.replace(/^https?:\/\/(www\.)?/, '');
    const [light, setLight] = React.useState(false);
    React.useEffect(() => { document.body.style.background = light ? '#f6f8fc' : '#0a1428'; }, [light]);
    return <div className={'mcc' + (light ? ' mcc-light' : '')} dir="rtl">
        <Nav light={light} onLight={() => setLight(!light)} />
        <header className="mcc-head">
            <div>
                <div className="mcc-en">MERSAD MEDIA COMMAND CENTER</div>
                <div className="mcc-brand">
                    <svg className="mcc-mark" viewBox="0 0 48 48" aria-hidden="true">
                        <defs><linearGradient id="mg" x1="0" y1="0" x2="48" y2="48"><stop offset="0" stopColor="#f0d38a" /><stop offset=".5" stopColor="#c9962f" /><stop offset="1" stopColor="#f4e0a6" /></linearGradient></defs>
                        <circle cx="24" cy="24" r="20" fill="none" stroke="url(#mg)" strokeWidth="2.4" />
                        <circle cx="24" cy="24" r="13.5" fill="none" stroke="#d9a93a" strokeWidth="1" opacity=".55" />
                        <circle cx="24" cy="24" r="3" fill="#e7c168" />
                    </svg>
                    <div>
                        <h1>مرصد الاقتصادية</h1>
                        <p className="mcc-tag">نراقب الأسواق.. ونكشف الأرقام</p>
                        <p className="mcc-cc">مركز القيادة الإعلامية</p>
                    </div>
                </div>
            </div>
            <span className="mcc-badge">المرحلة ٢ · خاص</span>
        </header>
        <p className="mcc-snap">لقطة بيانات: الصفحات {pdate(pg.generated_cairo)} · الموقع {dayhm(data.ss_at)}. يُعاد بناء هذه الصفحة كل ٥ دقائق.</p>
        <p className="mcc-src mcc-links">القناة <a href={ytUrl} target="_blank" rel="noopener" dir="ltr">{hnd(ytUrl)}</a> · الصفحة <a href={fbUrl} target="_blank" rel="noopener" dir="ltr">{hnd(fbUrl)}</a></p>

        <section className="mcc-hub" aria-label="خريطة المنصات">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="mcc-lines" aria-hidden="true">
                {nodes.map((n) => <line key={n.name} x1="50" y1="50" x2={n.x} y2={n.y} className={`mcc-l-${n.state}`} />)}
            </svg>
            <div className="mcc-core"><b>مرصد الاقتصادية</b><span>المركز</span></div>
            {nodes.map((n) => <div key={n.name} role="button" onClick={() => openEnt(n.id)} className={`mcc-node mcc-n-${n.state}`} style={{ left: `${n.x}%`, top: `${n.y}%` }}><small className="mcc-sec">{n.sector}</small><b>{n.name}</b><span>{n.sub || stLabel[n.state]}</span></div>)}
        </section>
        <div className="mcc-sides">
            <div className="mcc-node mcc-n-live"><b>منصة مرصد الاقتصادية – نسخة الويب</b><span>متصل، {num(data.sources_ok)} من {num(data.sources_total)} مصدر يعمل</span></div>
            <div className="mcc-node mcc-n-unk"><b>تطبيق مرصد الاقتصادية</b><span>لا قياس بعد</span></div>
        </div>

        <section className="mcc-tiles">
            {tiles.map((t) => <div key={t.k} className={`mcc-tile${t.v === '—' ? ' is-na' : ''}`}><span>{t.k}</span><b>{t.v}</b><em>{t.s}</em></div>)}
        </section>

        <section className="mcc-card">
            <h2>تحليلات الصفحات</h2>
            <p className="mcc-src">المصدر: واجهة ميتا Graph، لقطة {num(pg.generated_cairo.slice(8, 10).replace(/^0/, ''))} {MONTHS[+pg.generated_cairo.slice(5, 7) - 1]} {num(pg.generated_cairo.slice(11))}. التفاعل والمشاهدات آخر ٢٨ يوم، المنشورات آخر ١٤ يوم.</p>
            <ul className="mcc-pg">
                {pg.pages.map((x) => <li key={x.key}>
                    <b>{x.name}</b>
                    <div className="mcc-kv"><span>المتابعون</span><em>{num(x.followers)}</em></div>
                    <div className="mcc-kv"><span>متابعون جدد ٢٨ يوم</span><em>{num(x.follows28)}</em></div>
                    <div className="mcc-kv"><span>تفاعل ٢٨ يوم</span><em>{num(x.eng28)}</em></div>
                    <div className="mcc-kv"><span>مشاهدات ٢٨ يوم</span><em>{num(x.views28)}</em></div>
                    <div className="mcc-kv"><span>بوستات ١٤ يوم</span><em>{num(x.posts14)}</em></div>
                    <div className="mcc-kv"><span>تفاعلات / تعليقات / مشاركات</span><em>{num(x.react14)} / {num(x.comm14)} / {num(x.share14)}</em></div>
                    <div className="mcc-kv"><span>أفضل ساعة نشر (عينة {num(x.best_hour_posts ?? 0)} بوست)</span><em>{x.best_hour == null ? 'غير متاح' : num(x.best_hour) + ':٠٠'}</em></div>
                </li>)}
            </ul>
            <p className="mcc-src">أفضل ساعة تقدير أولي من عينة صغيرة، لا تعتمد عليه قبل أسبوعين من التجميع.</p>
        </section>

        <Entities />
        <Compare />
        <MahallaDesk />
        <MediaLib />

        <section className="mcc-card">
            <h2>حالة دورة المزامنة</h2>
            <div className="mcc-row">
                <Ring />
                <ul className="mcc-legend">
                    <li><i style={{ background: '#d9a93a' }} />نُشر في آخر دورة <b>{num(data.published)}</b></li>
                    <li><i style={{ background: '#26385f' }} />في الانتظار <b>{num(data.queued)}</b></li>
                    <li><i className="mcc-na" />مجدول / قيد المراجعة <b>غير متاح</b></li>
                </ul>
            </div>
            <p className="mcc-src">المصدر: سجل المزامنة، {dayhm(data.ss_at)}</p>
        </section>

        <Publishing />
        <PublishHeat />

        <Newsroom />
        <YouTube />
        <YTGrowth />

        <Triage />

        <PostAnalytics />

        <Studio />

        <Archive />

        <Security />

        <section className="mcc-card">
            <h2>آخر النشاط على الصفحات</h2>
            <p className="mcc-src">من بيانات الصفحات، لقطة {pdate(pg.generated_cairo)}.</p>
            <ul className="mcc-feed mcc-log">
                {(((pg as any).pub?.log || []) as any[]).filter((e) => e.kind === 'fb').slice(0, 6).map((e, i) => <li key={i}><span className="mcc-time">{dayhm(e.at)}</span><div><b>{e.ch}</b>{e.u ? <a href={e.u} target="_blank" rel="noreferrer">{e.act}</a> : e.act}</div></li>)}
            </ul>
        </section>

        <section className="mcc-card">
            <h2>حالة الخدمات</h2>
            <ul className="mcc-svc">
                <li><i className="ok" />مزامنة الموقع كل ٣٠ دقيقة <em>آخر تشغيل {hm(data.ss_at)}</em></li>
                <li><i className="ok" />ناشر الأخبار والذهب <em>آخر نشر {(() => { const f = (((pg as any).pub?.log || []) as any[]).filter((e) => e.kind === 'fb'); return f.length ? dayhm(f[0].at) : NA; })()}</em></li>
                <li><i className="ok" />مصادر الأخبار <em>{num(data.sources_ok)} من {num(data.sources_total)} تعمل</em></li>
                <li><i className="unk" />تطبيق مرصد الاقتصادية <em>غير معروف</em></li>
            </ul>
        </section>

        <Alerts />

        <section className="mcc-card">
            <h2>غير متاح حاليا</h2>
            <p className="mcc-src">لا أرقام تقديرية. كل بند هنا يظهر لما نربط مصدره.</p>
            <ul className="mcc-un">
                {unavailable.map(([a, b]) => <li key={a}><b>{a}</b><span>{b}</span></li>)}
            </ul>
        </section>

        <section className="mcc-card mcc-open">
            <h2>بند مفتوح: حسابك الشخصي</h2>
            <p className="mcc-src">قيد تفكيرك. لا شيء يتنفذ قبل قرارك.</p>
            <ul className="mcc-un">
                {['مشاركة بوستات مرصد الاقتصادية وBy the Way على بروفايلك وفي جروباتك', 'الرد على التعليقات ومتابعة جروبات أنت أدمن أو عضو فيها', 'تحضير تعليقات وبوستات بصوتك وتوافق قبل النشر', 'مساعدة في إدارة جروبات النائب والحزب والمحلة لو أنت أدمنها', 'مراجعة إعدادات الأمان والخصوصية'].map((t) => <li key={t}><b>{t}</b></li>)}
            </ul>
            <p className="mcc-src">تنبيه: النشاط الآلي الكثير قد يغلق الحساب، فنمشي بوتيرة بشرية. كل ما ينشر باسمك يحتاج موافقتك على الكلام قبل النشر. الدخول من الخزنة فقط.</p>
        </section>

        <section className="mcc-card">
            <h2>وحدات المنظومة</h2>
            <ul className="mcc-mod">
                {modules.map(([n, t, ph, st, nt]) => <li key={n} className={`mcc-m-${st}`}><em>{n}</em><b>{t}</b><span>{ph}</span><small className="mcc-sec">{nt}</small></li>)}
            </ul>
        </section>
        <p className="mcc-foot">لا يُنشر شيء من هذه الصفحة. أرقام بدون مصدر لا تظهر.</p>
    </div>;
}
