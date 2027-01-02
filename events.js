/* =====================================================
   行程資料｜首頁「最新消息」與「課程訊息」共用（只要改這個檔案）
   ─────────────────────────────────────────────────
   type（類別，共三種）：
     "market" = 擺攤　"course" = 課程　"trip" = 員工旅遊
   start ：開始日期，格式 "YYYY-MM-DD"
   end   ：結束日期（單日可省略）
   title ：標題（寫成和類別同名也可以，例如 "擺攤"）
   time  ：時間（選填）　place：地點（選填）
   note  ：備註（選填）
   status：狀態（選填），例如 "招生中"、"已額滿"；沒填就不顯示。
           行程結束後，沒填狀態會自動顯示「已結束」。
   link  ：報名或詳情連結（選填），可放 Google 表單、推廣教育大學的課程頁等
   linkText：連結的文字（選填），例如 "水晶手作報名"；沒填就顯示「了解詳情」
   ※ 新增一筆：複製一組 { } 貼在後面，並在前一組結尾加逗號。
   ※ 沒有列出的日期，就是可以線上預約的日子。
===================================================== */

const START_MONTH = "";            // 課程訊息頁一開始顯示的月份。留空＝自動（本月；本月沒有行程就跳到下一筆行程的月份）。要固定某個月才填 "YYYY-MM"

const TYPE_NAME = { market: "擺攤", course: "課程", trip: "員工旅遊" };

const EVENTS = [
    {
        start: "2026-11-07", end: "2026-11-08", type: "course",
        title: "進修",
        time: "10:00–18:00", place: "文化大學推廣教育",
        note: "歡迎來找靖靖聊聊，透過塔羅與水晶，陪你看看最近的自己。",
        link: ""
    },
    {
        start: "2026-11-21", end: "2026-11-22", type: "market",
        title: "擺攤",
        time: "12:00–18:00", place: "美麗島捷運站",
        note: "歡迎線上預約。",
        link: "https://cal.com/jing9562939/15min?user=jing9562939", linkText: "線上預約"
    },
    {
        start: "2026-11-28", end: "2026-11-29", type: "course",
        title: "進修",
        time: "10:00–18:00", place: "文化大學推廣教育",
        note: "歡迎線上預約。",
        link: "https://cal.com/jing9562939/15min?user=jing9562939", linkText: "線上預約"
    },
    {
        start: "2026-12-05", end: "2026-12-06", type: "market",
        title: "擺攤",
        time: "12:00–18:00", place: "高雄車站"
    },
    {
        start: "2026-12-19", end: "2026-12-20", type: "course",
        title: "課程 (水晶手作)",
        time: "12:00–18:00", place: "美麗島捷運站BC區",
        note: "冬季手作物語",
        link: "https://forms.gle/SKHr41rEemRs2Fea6", linkText: "查看課程"
    },
    {
        start: "2026-12-21", end: "2026-12-27", type: "trip",
        title: "員工旅遊",
        time: "08:00–00:00", place: "員工旅遊",
        note: "歡迎線上預約。",
        link: "https://cal.com/jing9562939/15min?user=jing9562939", linkText: "線上預約"
    },
   {
        start: "2027-01-09", end: "2027-01-11", type: "trip",
        title: "員工旅遊",
        time: "08:00–00:00", place: "員工旅遊",
        note: "歡迎線上預約。",
        link: "https://cal.com/jing9562939/15min?user=jing9562939", linkText: "線上預約"
    },
    {
        start: "2027-01-01", end: "2027-01-02", type: "market",
        title: "塔羅占卜擺攤",
        time: "15:00–18:00", place: "台南趣淘漫旅"
    },
    {
        start: "2027-01-26", type: "course",
        title: "進修",
        time: "18:00–22:00", place: "線上課程"
    },
    {
        start: "2027-04-18", type: "course",
        title: "簡單學會生命靈數",
        time: "14:00–17:00",
        status: "招生中",
        link: "https://forms.gle/f55fMzjYhHeVtC1M8", linkText: "立即報名"
    },
];


/* =====================================================
   首頁輪播的「課程招生」消息（顯示在首頁最上方輪播的最前面）
   ─────────────────────────────────────────────────
   tag  ：類別文字（例如 "課程招生"）
   title：標題　　note：補充說明（例如 "3月招生中"）
   link ：報名或詳情連結（選填）　linkText：連結文字（選填，沒填顯示「了解詳情」）
   ※ 新增一筆：複製一組 { } 貼在後面，並在前一組結尾加逗號。
   ※ 招生結束就把那一組刪掉或前面加 // 。
===================================================== */
const NEWS = [
    { tag: "課程招生", title: "簡單學會生命靈數", note: "4/18（日）14:00–17:00・招生中", link: "https://forms.gle/f55fMzjYhHeVtC1M8", linkText: "立即報名" },
];

/* ---------- 以下為共用小工具，不需要修改 ---------- */
const WEEK = ["日", "一", "二", "三", "四", "五", "六"];
// 舊資料的 "study"（進修）、"teach"（教學）一律視為「課程」
EVENTS.forEach(ev => { if (ev.type === "study" || ev.type === "teach") ev.type = "course"; });

const pad2 = n => String(n).padStart(2, "0");
const keyOf = (y, m, d) => y + "-" + pad2(m + 1) + "-" + pad2(d);
const parseDate = str => { const [y, m, d] = str.split("-").map(Number); return new Date(y, m - 1, d); };
const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const todayKey = (() => { const t = new Date(); return keyOf(t.getFullYear(), t.getMonth(), t.getDate()); })();

function fmtRange(ev) {
    const s = parseDate(ev.start), e = parseDate(ev.end || ev.start);
    const f = d => (d.getMonth() + 1) + "/" + d.getDate() + "（" + WEEK[d.getDay()] + "）";
    return ev.end && ev.end !== ev.start ? f(s) + " – " + f(e) : f(s);
}
// 標題與類別同名時（例如「擺攤」），改用地點當標題，避免重複
function headline(ev) {
    return ev.title === TYPE_NAME[ev.type] ? (ev.place || ev.title) : ev.title;
}
// 尚未結束的行程，依日期排序
function upcomingEvents(limit) {
    return EVENTS.filter(ev => (ev.end || ev.start) >= todayKey)
                 .sort((a, b) => a.start.localeCompare(b.start))
                 .slice(0, limit || 99);
}
