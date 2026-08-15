import React, { useState, useMemo } from "react";
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, CartesianGrid, BarChart, Bar,
} from "recharts";
import {
  LayoutDashboard, TrendingUp, TrendingDown, Target, PieChart as PieIcon,
  BookOpen, HelpCircle, Library, Settings as SettingsIcon, Plus, Trash2,
  Pencil, Moon, Sun, X, Search, AlertTriangle, CheckCircle2, Wallet,
  ChevronRight, Menu, Sparkles,
} from "lucide-react";

/* ---------------------------------- Tasarım Tokenleri ---------------------------------- */

const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600;700&display=swap');`;

const GLOBAL_CSS = `
${FONT_IMPORT}

.fin-root {
  --bg: #F6F7F9;
  --surface: #FFFFFF;
  --surface-2: #F0F2F5;
  --ink: #14181F;
  --ink-soft: #5B6472;
  --border: #E4E7EC;
  --green: #157A52;
  --green-bg: #E6F4EE;
  --red: #C4392F;
  --red-bg: #FBEAE8;
  --blue: #2056A8;
  --blue-bg: #E8F0FC;
  --yellow: #9C6B0B;
  --yellow-bg: #FBF1DD;
  --accent: #2056A8;
  --radius: 14px;
  --shadow: 0 1px 2px rgba(20,24,31,0.04), 0 4px 16px rgba(20,24,31,0.05);
  font-family: 'Inter', sans-serif;
  color: var(--ink);
  background: var(--bg);
  min-height: 100%;
  transition: background 0.2s ease, color 0.2s ease;
}
.fin-root[data-theme="dark"] {
  --bg: #0F1216;
  --surface: #171B21;
  --surface-2: #1D222A;
  --ink: #EDEFF2;
  --ink-soft: #9AA3B0;
  --border: #262B33;
  --green: #3FCB94;
  --green-bg: rgba(63,203,148,0.12);
  --red: #F0776B;
  --red-bg: rgba(240,119,107,0.12);
  --blue: #6FA6E8;
  --blue-bg: rgba(111,166,232,0.12);
  --yellow: #E3B04B;
  --yellow-bg: rgba(227,176,75,0.12);
  --shadow: 0 1px 2px rgba(0,0,0,0.2), 0 8px 24px rgba(0,0,0,0.3);
}
.fin-root * { box-sizing: border-box; }
.fin-serif { font-family: 'Fraunces', serif; }
.fin-mono { font-family: 'IBM Plex Mono', monospace; font-variant-numeric: tabular-nums; }

.fin-shell { display: flex; min-height: 100vh; }
.fin-sidebar {
  width: 248px; flex-shrink: 0; background: var(--surface);
  border-right: 1px solid var(--border); padding: 24px 14px;
  display: flex; flex-direction: column; gap: 4px;
}
.fin-sidebar-header { display:flex; align-items:center; gap:10px; padding: 4px 10px 22px 10px; }
.fin-logo-mark {
  width: 34px; height: 34px; border-radius: 9px; background: var(--ink);
  display:flex; align-items:center; justify-content:center; flex-shrink:0;
}
.fin-nav-item {
  display:flex; align-items:center; gap:11px; padding: 10px 12px; border-radius: 10px;
  cursor:pointer; color: var(--ink-soft); font-size: 13.5px; font-weight: 500;
  border: none; background: transparent; width:100%; text-align:left; transition: all .12s ease;
}
.fin-nav-item:hover { background: var(--surface-2); color: var(--ink); }
.fin-nav-item.active { background: var(--ink); color: var(--bg); }
.fin-nav-group-label { font-size: 10.5px; text-transform: uppercase; letter-spacing: 0.07em; color: var(--ink-soft); opacity:0.6; padding: 16px 12px 6px; font-weight:600; }

.fin-main { flex: 1; min-width: 0; }
.fin-topbar {
  display:flex; align-items:center; justify-content:space-between; padding: 18px 32px;
  border-bottom: 1px solid var(--border); background: var(--surface);
  position: sticky; top:0; z-index: 5;
}
.fin-content { padding: 28px 32px 60px; max-width: 1200px; }

.fin-card {
  background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
  box-shadow: var(--shadow); padding: 20px;
}
.fin-card-tight { padding: 16px; }

.fin-h1 { font-family:'Fraunces', serif; font-size: 26px; font-weight: 600; letter-spacing: -0.01em; margin: 0; }
.fin-h2 { font-family:'Fraunces', serif; font-size: 19px; font-weight: 600; margin: 0 0 2px; }
.fin-label { font-size: 12px; color: var(--ink-soft); font-weight: 500; }
.fin-sub { font-size: 13px; color: var(--ink-soft); }

.fin-btn {
  display:inline-flex; align-items:center; gap:7px; padding: 9px 15px; border-radius: 9px;
  font-size: 13px; font-weight: 600; cursor:pointer; border: 1px solid transparent;
  transition: all .12s ease; white-space: nowrap;
}
.fin-btn-primary { background: var(--ink); color: var(--bg); }
.fin-btn-primary:hover { opacity: 0.85; }
.fin-btn-ghost { background: transparent; color: var(--ink); border-color: var(--border); }
.fin-btn-ghost:hover { background: var(--surface-2); }
.fin-btn-danger { background: transparent; color: var(--red); }
.fin-btn-danger:hover { background: var(--red-bg); }
.fin-btn-icon { padding: 7px; border-radius: 8px; }

.fin-input, .fin-select {
  width: 100%; padding: 9px 11px; border-radius: 9px; border: 1px solid var(--border);
  background: var(--surface); color: var(--ink); font-size: 13.5px; font-family: inherit;
  outline: none; transition: border-color .12s ease;
}
.fin-input:focus, .fin-select:focus { border-color: var(--accent); }
.fin-field { display:flex; flex-direction:column; gap: 6px; }

.fin-badge {
  display:inline-flex; align-items:center; gap:5px; padding: 3px 9px; border-radius: 999px;
  font-size: 11.5px; font-weight: 600;
}
.fin-progress-track { height: 7px; border-radius: 999px; background: var(--surface-2); overflow:hidden; }
.fin-progress-fill { height: 100%; border-radius: 999px; transition: width .3s ease; }

.fin-table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
.fin-table th { text-align:left; font-size: 11px; text-transform:uppercase; letter-spacing:0.05em; color: var(--ink-soft); font-weight:600; padding: 8px 10px; border-bottom: 1px solid var(--border); }
.fin-table td { padding: 11px 10px; border-bottom: 1px solid var(--border); }
.fin-table tr:last-child td { border-bottom: none; }
.fin-table tr:hover td { background: var(--surface-2); }

.fin-grid { display:grid; gap: 16px; }
.fin-grid-4 { grid-template-columns: repeat(4, 1fr); }
.fin-grid-2 { grid-template-columns: repeat(2, 1fr); }
.fin-grid-3 { grid-template-columns: repeat(3, 1fr); }

.fin-modal-overlay { position: fixed; inset:0; background: rgba(10,12,15,0.5); display:flex; align-items:center; justify-content:center; z-index: 50; padding: 20px; }
.fin-modal { background: var(--surface); border-radius: 16px; padding: 24px; width: 100%; max-width: 440px; box-shadow: 0 20px 60px rgba(0,0,0,0.3); max-height: 88vh; overflow-y:auto; }

.fin-pill-toggle { display:flex; background: var(--surface-2); border-radius: 10px; padding: 3px; gap: 3px; }
.fin-pill-toggle button { flex:1; padding: 7px 10px; border-radius: 7px; border:none; background:transparent; font-size:12.5px; font-weight:600; color: var(--ink-soft); cursor:pointer; }
.fin-pill-toggle button.active { background: var(--surface); color: var(--ink); box-shadow: var(--shadow); }

.fin-accordion-item { border-bottom: 1px solid var(--border); }
.fin-accordion-header { display:flex; align-items:center; justify-content:space-between; padding: 14px 4px; cursor:pointer; }

@media (max-width: 900px) {
  .fin-grid-4 { grid-template-columns: repeat(2, 1fr); }
  .fin-grid-3, .fin-grid-2 { grid-template-columns: 1fr; }
  .fin-sidebar { position: fixed; z-index: 40; left:0; top:0; bottom:0; transform: translateX(-100%); transition: transform .2s ease; }
  .fin-sidebar.open { transform: translateX(0); }
  .fin-content { padding: 20px 16px 48px; }
  .fin-topbar { padding: 14px 16px; }
}
`;

/* ---------------------------------- Sabitler ---------------------------------- */

const INCOME_CATEGORIES = ["Maaş", "Burs", "Serbest Çalışma", "Ek İş", "Yatırım Geliri", "Kira Geliri", "Diğer"];
const EXPENSE_CATEGORIES = ["Kira", "Faturalar", "Market", "Ulaşım", "Eğitim", "Sağlık", "Eğlence", "Giyim", "Teknoloji", "Abonelikler", "Yeme & İçme", "Diğer"];
const PAYMENT_METHODS = ["Nakit", "Banka Kartı", "Kredi Kartı", "Havale/EFT"];

const CATEGORY_COLORS = {
  "Kira": "#2056A8", "Faturalar": "#6FA6E8", "Market": "#157A52", "Ulaşım": "#9C6B0B",
  "Eğitim": "#7C5CBF", "Sağlık": "#C4392F", "Eğlence": "#D98A3D", "Giyim": "#3FA7A0",
  "Teknoloji": "#5B6472", "Abonelikler": "#B5548C", "Yeme & İçme": "#E0A83E", "Diğer": "#8A94A6",
};

const todayISO = () => new Date().toISOString().slice(0, 10);
const monthsAgoISO = (n, day = 5) => { const d = new Date(); d.setMonth(d.getMonth() - n); d.setDate(day); return d.toISOString().slice(0, 10); };
const uid = () => Math.random().toString(36).slice(2, 10);
const fmtTRY = (n) => (Math.round(n * 100) / 100).toLocaleString("tr-TR", { maximumFractionDigits: 0 }) + " TL";
const monthKey = (iso) => iso.slice(0, 7);
const thisMonthKey = () => todayISO().slice(0, 7);

/* ---------------------------------- Demo Veri ---------------------------------- */

const seedTransactions = () => [
  { id: uid(), type: "income", name: "Maaş", amount: 32000, date: monthsAgoISO(0, 1), category: "Maaş", description: "", recurring: true },
  { id: uid(), type: "income", name: "Freelance proje", amount: 4200, date: monthsAgoISO(0, 8), category: "Serbest Çalışma", description: "Web sitesi işi", recurring: false },
  { id: uid(), type: "income", name: "Maaş", amount: 31500, date: monthsAgoISO(1, 1), category: "Maaş", description: "", recurring: true },
  { id: uid(), type: "income", name: "Maaş", amount: 31500, date: monthsAgoISO(2, 1), category: "Maaş", description: "", recurring: true },

  { id: uid(), type: "expense", name: "Kira", amount: 9500, date: monthsAgoISO(0, 3), category: "Kira", description: "", paymentMethod: "Havale/EFT", fixed: true },
  { id: uid(), type: "expense", name: "Elektrik & Su", amount: 890, date: monthsAgoISO(0, 6), category: "Faturalar", description: "", paymentMethod: "Banka Kartı", fixed: true },
  { id: uid(), type: "expense", name: "Market alışverişi", amount: 2350, date: monthsAgoISO(0, 9), category: "Market", description: "", paymentMethod: "Kredi Kartı", fixed: false },
  { id: uid(), type: "expense", name: "Market alışverişi", amount: 1180, date: monthsAgoISO(0, 20), category: "Market", description: "", paymentMethod: "Kredi Kartı", fixed: false },
  { id: uid(), type: "expense", name: "Otobüs kartı", amount: 650, date: monthsAgoISO(0, 4), category: "Ulaşım", description: "", paymentMethod: "Nakit", fixed: false },
  { id: uid(), type: "expense", name: "Netflix + Spotify", amount: 420, date: monthsAgoISO(0, 2), category: "Abonelikler", description: "", paymentMethod: "Kredi Kartı", fixed: true },
  { id: uid(), type: "expense", name: "Restoran", amount: 1650, date: monthsAgoISO(0, 12), category: "Yeme & İçme", description: "Arkadaşlarla akşam yemeği", paymentMethod: "Kredi Kartı", fixed: false },
  { id: uid(), type: "expense", name: "Kafe", amount: 720, date: monthsAgoISO(0, 15), category: "Yeme & İçme", description: "", paymentMethod: "Banka Kartı", fixed: false },
  { id: uid(), type: "expense", name: "Sinema", amount: 480, date: monthsAgoISO(0, 18), category: "Eğlence", description: "", paymentMethod: "Kredi Kartı", fixed: false },

  { id: uid(), type: "expense", name: "Kira", amount: 9500, date: monthsAgoISO(1, 3), category: "Kira", description: "", paymentMethod: "Havale/EFT", fixed: true },
  { id: uid(), type: "expense", name: "Market", amount: 3100, date: monthsAgoISO(1, 10), category: "Market", description: "", paymentMethod: "Kredi Kartı", fixed: false },
  { id: uid(), type: "expense", name: "Faturalar", amount: 940, date: monthsAgoISO(1, 6), category: "Faturalar", description: "", paymentMethod: "Banka Kartı", fixed: true },
  { id: uid(), type: "expense", name: "Yeme içme", amount: 2200, date: monthsAgoISO(1, 14), category: "Yeme & İçme", description: "", paymentMethod: "Kredi Kartı", fixed: false },
  { id: uid(), type: "expense", name: "Giyim", amount: 1400, date: monthsAgoISO(1, 22), category: "Giyim", description: "", paymentMethod: "Kredi Kartı", fixed: false },

  { id: uid(), type: "expense", name: "Kira", amount: 9000, date: monthsAgoISO(2, 3), category: "Kira", description: "", paymentMethod: "Havale/EFT", fixed: true },
  { id: uid(), type: "expense", name: "Market", amount: 2800, date: monthsAgoISO(2, 11), category: "Market", description: "", paymentMethod: "Kredi Kartı", fixed: false },
  { id: uid(), type: "expense", name: "Faturalar", amount: 860, date: monthsAgoISO(2, 6), category: "Faturalar", description: "", paymentMethod: "Banka Kartı", fixed: true },
  { id: uid(), type: "expense", name: "Ulaşım", amount: 600, date: monthsAgoISO(2, 5), category: "Ulaşım", description: "", paymentMethod: "Nakit", fixed: false },
];

const seedBudgets = () => ({ "Market": 4000, "Ulaşım": 800, "Eğlence": 1000, "Yeme & İçme": 2000, "Faturalar": 1000, "Giyim": 1200 });

const seedGoals = () => [
  { id: uid(), name: "Acil Durum Fonu", target: 60000, current: 21000, deadline: "2027-03-01" },
  { id: uid(), name: "Laptop", target: 40000, current: 15000, deadline: "2026-12-15" },
  { id: uid(), name: "Tatil", target: 18000, current: 4200, deadline: "2027-06-01" },
];

/* ---------------------------------- Finansal Okuryazarlık İçeriği ---------------------------------- */

const LITERACY_CONTENT = {
  "Başlangıç": [
    { t: "Bütçe nedir?", body: "Bütçe, belli bir dönemde ne kadar gelir elde edeceğinin ve bu geliri nasıl harcayacağının önceden planlanmasıdır. Bir bütçe, paranın kontrolsüzce akıp gitmesini önler ve hedeflere göre yönlendirilmesini sağlar.", example: "Aylık 30.000 TL gelirin varsa; 15.000 TL kira ve faturalara, 8.000 TL yaşam giderlerine, 4.000 TL tasarrufa ve 3.000 TL keyif harcamalarına ayırman bir bütçe planıdır." },
    { t: "Gelir ve gider nedir?", body: "Gelir, sana giren para; maaş, burs, ek iş gibi kaynaklardan gelir. Gider ise senden çıkan paradır; kira, market, fatura gibi harcamalardır. Sağlıklı bir finansal tablo, gelirin giderden fazla olduğu tablodur.", example: "3.000 TL gelirin, 2.400 TL giderin varsa ayda 600 TL pozitif bakiyen olur." },
    { t: "İhtiyaç ve istek arasındaki fark", body: "İhtiyaç, yaşamını sürdürmek için zorunlu olan şeydir: kira, market, faturalar. İstek ise yaşam kalitesini artıran ama zorunlu olmayan şeydir: yeni bir telefon, dışarıda yemek. Bütçe yaparken önce ihtiyaçlar karşılanır.", example: "Ev kirası bir ihtiyaçtır; her ay yeni kıyafet almak çoğunlukla bir istektir." },
    { t: "Tasarruf nedir?", body: "Tasarruf, gelirinin harcamadığın kısmını gelecekte kullanmak üzere bir kenara ayırmandır. Düzenli tasarruf, hem beklenmedik giderlere karşı seni korur hem de hedeflerine ulaşmanı sağlar.", example: "Ayda 3.000 TL kazanıp 500 TL biriktirirsen tasarruf oranın %16,6 olur." },
    { t: "Acil durum fonu nedir?", body: "Acil durum fonu, iş kaybı, sağlık sorunu gibi beklenmedik durumlarda kullanılmak üzere ayrılan, kolay ulaşılabilir bir birikimdir. Genellikle 3-6 aylık zorunlu giderini karşılayacak büyüklükte olması önerilir.", example: "Aylık zorunlu giderin 12.000 TL ise 36.000-72.000 TL'lik bir acil durum fonu hedeflenebilir." },
    { t: "Borç nedir?", body: "Borç, bugün kullandığın ama ileride geri ödemen gereken paradır. Kredi kartı, ihtiyaç kredisi gibi araçlarla oluşur. Kontrolsüz borçlanma, gelecekteki gelirini önceden harcamak anlamına gelir.", example: "5.000 TL'yi kredi kartıyla harcayıp ay sonunda ödemezsen, kalan tutar üzerinden faiz işlemeye başlar." },
    { t: "Faiz nedir?", body: "Faiz, borç alınan ya da biriktirilen para üzerinden zaman içinde ödenen veya kazanılan ek tutardır. Borç alırken faiz bir maliyettir; tasarruf ederken faiz bir kazançtır.", example: "%2 aylık faizle 1.000 TL borç alırsan, bir ay sonra 1.020 TL geri ödersin." },
  ],
  "Orta Seviye": [
    { t: "Enflasyon", body: "Enflasyon, mal ve hizmet fiyatlarının genel düzeyinin zamanla artması, dolayısıyla paranın satın alma gücünün azalmasıdır. Enflasyon yüksekken elde nakit tutmak, birikiminin reel değerini aşındırır.", example: "Yıllık enflasyon %40 ise, bu yıl 1.000 TL'ye aldığın sepeti gelecek yıl yaklaşık 1.400 TL'ye alırsın." },
    { t: "Bileşik faiz", body: "Bileşik faiz, sadece anapara üzerinden değil, daha önce kazanılan faizin de üzerine yeniden faiz işlemesidir. Zaman geçtikçe birikimi katlanarak büyütür; bu yüzden erken başlamak önemlidir.", example: "10.000 TL'yi yıllık %20 bileşik faizle değerlendirirsen, 3 yıl sonunda yaklaşık 17.280 TL'ye ulaşırsın." },
    { t: "Kredi", body: "Kredi, bir finans kuruluşundan belirli bir vade ve faiz karşılığında alınan borç parasıdır. İhtiyaç kredisi, taşıt kredisi, konut kredisi gibi türleri vardır. Kredi kullanmadan önce toplam geri ödeme tutarını görmek önemlidir.", example: "50.000 TL'lik krediyi 12 ay vadeyle çekersen, faiziyle birlikte toplam geri ödemen anaparadan belirgin şekilde yüksek olabilir." },
    { t: "Kredi kartı", body: "Kredi kartı, harcamalarını ileride ödemek üzere kullanmanı sağlayan bir araçtır. Dönem borcunun tamamı ödenmezse kalan bakiyeye yüksek faiz işler; bu yüzden asgari ödemeyle idare etmek maliyetlidir.", example: "3.000 TL borcun varsa ve sadece asgari tutarı ödersen, kalan kısım yüksek faizle büyümeye devam eder." },
    { t: "Borç yönetimi", body: "Borç yönetimi, mevcut borçları önceliklendirerek, en yüksek faizli borcu önce kapatarak ve yeni borçlanmayı sınırlayarak finansal yükü kontrol altında tutmaktır.", example: "İki borcun varsa ve biri %5, diğeri %2 aylık faizliyse, elindeki fazla parayı önce %5 faizli borca ayırmak daha mantıklıdır." },
    { t: "Yatırımın temel mantığı", body: "Yatırım, bugünkü parayı gelecekte daha fazla değere ulaşması umuduyla bir araca yönlendirmektir. Her yatırımın bir getiri beklentisi ve bir risk seviyesi vardır; bu ikisi genelde birlikte hareket eder.", example: "Bankada nakit tutmak düşük risklidir ama düşük getiri sağlar; hisse senedi daha yüksek getiri potansiyeli taşır ama değer kaybı riski de yüksektir." },
    { t: "Risk ve getiri", body: "Genel kural olarak, daha yüksek getiri potansiyeli olan araçlar daha yüksek risk taşır. Yatırım kararı verirken kişinin risk toleransı ve vadesi belirleyici olmalıdır.", example: "Devlet tahvili düşük riskli-düşük getirili, hisse senedi yüksek riskli-yüksek potansiyel getirilidir." },
    { t: "Çeşitlendirme", body: "Çeşitlendirme, birikimi tek bir araca değil, farklı varlık türlerine dağıtarak riski azaltma stratejisidir. 'Yumurtaları aynı sepete koymamak' bu ilkeyi özetler.", example: "Tüm birikimini tek bir şirketin hissesine yatırmak yerine, farklı sektörlerden hisseler, tahvil ve nakit arasında dağıtmak riski azaltır." },
  ],
  "İleri Seviye": [
    { t: "Hisse senetleri", body: "Hisse senedi, bir şirketin ortaklık payını temsil eden finansal araçtır. Hisse senedi sahibi, şirketin kâr ve zararına ortak olur; fiyatı arz-talebe ve şirket performansına göre değişir.", example: "Bir şirketin hisse senedini alırsan, şirket kâr ettikçe hissenin değeri artabilir veya kâr payı (temettü) alabilirsin." },
    { t: "Tahviller", body: "Tahvil, devletin veya şirketlerin borçlanmak amacıyla çıkardığı, önceden belirlenmiş bir vade ve genellikle sabit bir getiri sunan borçlanma aracıdır. Hisse senedine göre daha düşük risk taşır.", example: "Devlet tahvili alan bir yatırımcı, vade sonunda anaparasını ve belirlenen faizi geri alır." },
    { t: "Fonlar", body: "Yatırım fonu, birçok yatırımcının parasını bir araya getirip profesyonel bir yönetici tarafından hisse, tahvil gibi farklı araçlara yatırılmasını sağlayan bir yapıdır. Küçük birikimlerle bile çeşitlendirme imkânı sunar.", example: "10.000 TL ile tek başına 20 farklı hisse almak zor olabilir, ama bir fon üzerinden bu çeşitliliğe dolaylı olarak sahip olabilirsin." },
    { t: "ETF mantığı", body: "ETF (borsa yatırım fonu), bir endeksi veya sektörü takip eden, borsada hisse senedi gibi alınıp satılabilen fon türüdür. Düşük maliyetle geniş çeşitlendirme sağlar.", example: "Bir endeks ETF'i alarak, o endeksteki onlarca şirkete tek işlemle yatırım yapmış olursun." },
    { t: "Portföy çeşitlendirme", body: "Portföy çeşitlendirmesi, farklı varlık sınıflarını (hisse, tahvil, döviz, altın vb.) belirli oranlarda bir araya getirerek toplam riski dengelemektir. Kişinin yaşına, hedefine ve risk toleransına göre şekillenir.", example: "Genç ve uzun vadeli bir yatırımcı portföyünün büyük kısmını hisseye ayırırken, emekliliğe yakın biri daha çok tahvil ve nakit tercih edebilir." },
    { t: "Risk yönetimi", body: "Risk yönetimi, olası kayıpları sınırlamak için pozisyon büyüklüğünü, çeşitlendirmeyi ve vadeyi bilinçli şekilde ayarlamaktır. Kısa vadede ihtiyaç duyulacak parayı yüksek riskli araçlara yatırmamak temel bir kuraldır.", example: "6 ay sonra kullanılacak bir ev peşinatını yüksek oynaklıktaki bir yatırım aracında tutmak riskli olur." },
    { t: "Uzun vadeli yatırım", body: "Uzun vadeli yatırım, kısa dönemli fiyat dalgalanmalarını göz ardı ederek yıllar içinde büyümeyi hedefleyen bir yaklaşımdır. Bileşik faizin gücünden en çok uzun vadede yararlanılır.", example: "Aynı miktarda parayı 5 yıl yerine 20 yıl boyunca değerlendirmek, bileşik getiri sayesinde çok daha büyük bir birikime dönüşebilir." },
    { t: "Emeklilik planlaması", body: "Emeklilik planlaması, çalışma hayatı boyunca düzenli olarak birikim yaparak, emeklilik döneminde gelir kaybını telafi edecek bir fon oluşturmaktır. Erken başlamak, gereken aylık katkı miktarını önemli ölçüde azaltır.", example: "25 yaşında küçük bir tutarla emeklilik birikimine başlayan biri, 40 yaşında başlayana göre çok daha az aylık katkıyla aynı hedefe ulaşabilir." },
  ],
};

const DICTIONARY_TERMS = [
  { term: "Bütçe", category: "Başlangıç", def: "Belirli bir dönemdeki gelir ve giderlerin önceden planlanmasıdır." },
  { term: "Gelir", category: "Başlangıç", def: "Kişiye giren, maaş veya diğer kaynaklardan elde edilen paradır." },
  { term: "Gider", category: "Başlangıç", def: "Kişinin harcadığı, dışarı çıkan paradır." },
  { term: "Tasarruf", category: "Başlangıç", def: "Gelirin harcanmayıp bir kenara ayrılan kısmıdır." },
  { term: "Acil Durum Fonu", category: "Başlangıç", def: "Beklenmedik giderler için ayrılan, kolay erişilebilir birikimdir." },
  { term: "Borç", category: "Başlangıç", def: "Geri ödenmek üzere kullanılan, başkasına ait paradır." },
  { term: "Enflasyon", category: "Orta Seviye", def: "Paranın satın alma gücünün zaman içinde azalmasıdır." },
  { term: "Bileşik Faiz", category: "Orta Seviye", def: "Anapara ve önceki faizler üzerinden yeniden faiz hesaplanmasıdır." },
  { term: "Kredi Notu", category: "Orta Seviye", def: "Bir kişinin borç ödeme geçmişine göre hesaplanan güvenilirlik puanıdır." },
  { term: "Likidite", category: "Orta Seviye", def: "Bir varlığın hızlı ve değer kaybı olmadan nakde çevrilebilme kolaylığıdır." },
  { term: "Çeşitlendirme", category: "Orta Seviye", def: "Riski azaltmak için birikimin farklı varlıklara dağıtılmasıdır." },
  { term: "Hisse Senedi", category: "İleri Seviye", def: "Bir şirketteki ortaklık payını temsil eden finansal araçtır." },
  { term: "Tahvil", category: "İleri Seviye", def: "Devlet veya şirketlerin çıkardığı, sabit getirili borçlanma aracıdır." },
  { term: "ETF", category: "İleri Seviye", def: "Bir endeksi takip eden ve borsada işlem gören yatırım fonudur." },
  { term: "Portföy", category: "İleri Seviye", def: "Bir yatırımcının sahip olduğu tüm varlıkların bütünüdür." },
  { term: "Getiri", category: "İleri Seviye", def: "Bir yatırımın belirli bir dönemde sağladığı kazanç oranıdır." },
];

const QUIZ_QUESTIONS = [
  { q: "Bütçe yaparken önce hangisi karşılanmalıdır?", options: ["İstekler", "İhtiyaçlar", "Lüks harcamalar", "Hepsi eşit önceliktedir"], correct: 1, explain: "Kira, market gibi zorunlu ihtiyaçlar, isteklerden önce bütçede yer bulmalıdır." },
  { q: "Acil durum fonu genellikle kaç aylık gideri karşılayacak büyüklükte önerilir?", options: ["1 hafta", "1 ay", "3-6 ay", "10 yıl"], correct: 2, explain: "Beklenmedik durumlara karşı 3-6 aylık zorunlu gideri karşılayacak bir fon önerilir." },
  { q: "Bileşik faiz nedir?", options: ["Sadece ana para üzerinden hesaplanan faiz", "Faizin de faiz kazandırması", "Sabit bir vergi türü", "Bankanın aldığı işlem ücreti"], correct: 1, explain: "Bileşik faizde, kazanılan faiz de anaparaya eklenerek yeniden faiz üretir." },
  { q: "Enflasyon arttığında ne olur?", options: ["Paranın satın alma gücü artar", "Fiyatlar genel olarak düşer", "Paranın satın alma gücü azalır", "Hiçbir etkisi yoktur"], correct: 2, explain: "Enflasyon, fiyatlar genel düzeyinin artması ve paranın değerinin zamanla erimesidir." },
  { q: "Portföy çeşitlendirmesinin temel amacı nedir?", options: ["Getiriyi garanti etmek", "Riski azaltmak", "Vergiden muaf olmak", "Tek bir hisseye yoğunlaşmak"], correct: 1, explain: "Farklı varlıklara dağılım, tek bir varlıktaki olumsuz gelişmenin toplam etkisini azaltır." },
  { q: "Kredi kartında sadece asgari tutarı ödemenin sonucu nedir?", options: ["Borç hemen kapanır", "Kalan bakiyeye faiz işlemeye devam eder", "Faiz uygulanmaz", "Kredi notu otomatik yükselir"], correct: 1, explain: "Asgari ödeme borcu kapatmaz; kalan tutar üzerinden faiz işlemeye devam eder." },
];

/* ---------------------------------- Küçük Yardımcı Bileşenler ---------------------------------- */

function Field({ label, children }) {
  return <div className="fin-field"><label className="fin-label">{label}</label>{children}</div>;
}

function ProgressBar({ pct, color }) {
  const clamped = Math.max(0, Math.min(100, pct));
  return (
    <div className="fin-progress-track">
      <div className="fin-progress-fill" style={{ width: `${clamped}%`, background: color }} />
    </div>
  );
}

function Badge({ tone, children }) {
  const map = {
    green: { bg: "var(--green-bg)", fg: "var(--green)" },
    red: { bg: "var(--red-bg)", fg: "var(--red)" },
    blue: { bg: "var(--blue-bg)", fg: "var(--blue)" },
    yellow: { bg: "var(--yellow-bg)", fg: "var(--yellow)" },
  };
  const c = map[tone] || map.blue;
  return <span className="fin-badge" style={{ background: c.bg, color: c.fg }}>{children}</span>;
}

function Modal({ title, onClose, children }) {
  return (
    <div className="fin-modal-overlay" onClick={onClose}>
      <div className="fin-modal" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h3 className="fin-h2">{title}</h3>
          <button className="fin-btn fin-btn-ghost fin-btn-icon" onClick={onClose}><X size={16} /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

function EmptyState({ icon: Icon, text }) {
  return (
    <div style={{ textAlign: "center", padding: "40px 20px", color: "var(--ink-soft)" }}>
      <Icon size={28} style={{ opacity: 0.4, marginBottom: 10 }} />
      <div style={{ fontSize: 13.5 }}>{text}</div>
    </div>
  );
}

/* ---------------------------------- İşlem Formu (Gelir/Gider ortak) ---------------------------------- */

function TransactionForm({ type, categories, initial, onSave, onCancel }) {
  const [name, setName] = useState(initial?.name || "");
  const [amount, setAmount] = useState(initial?.amount ?? "");
  const [date, setDate] = useState(initial?.date || todayISO());
  const [category, setCategory] = useState(initial?.category || categories[0]);
  const [description, setDescription] = useState(initial?.description || "");
  const [recurring, setRecurring] = useState(initial?.recurring ?? false);
  const [fixed, setFixed] = useState(initial?.fixed ?? false);
  const [paymentMethod, setPaymentMethod] = useState(initial?.paymentMethod || PAYMENT_METHODS[0]);
  const [error, setError] = useState("");

  const submit = () => {
    if (!name.trim()) return setError("Lütfen bir ad girin.");
    const amt = parseFloat(amount);
    if (!amt || amt <= 0) return setError("Lütfen geçerli bir tutar girin.");
    if (!date) return setError("Lütfen bir tarih seçin.");
    setError("");
    onSave({
      id: initial?.id || uid(), type, name: name.trim(), amount: amt, date, category, description: description.trim(),
      ...(type === "income" ? { recurring } : { paymentMethod, fixed }),
    });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
      <Field label={type === "income" ? "Gelir adı" : "Harcama adı"}>
        <input className="fin-input" value={name} onChange={(e) => setName(e.target.value)} placeholder={type === "income" ? "örn. Maaş" : "örn. Market alışverişi"} />
      </Field>
      <div className="fin-grid fin-grid-2">
        <Field label="Tutar (TL)">
          <input className="fin-input fin-mono" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0" />
        </Field>
        <Field label="Tarih">
          <input className="fin-input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </Field>
      </div>
      <Field label="Kategori">
        <select className="fin-select" value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </Field>
      {type === "expense" && (
        <Field label="Ödeme yöntemi">
          <select className="fin-select" value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
            {PAYMENT_METHODS.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
        </Field>
      )}
      <Field label="Açıklama (opsiyonel)">
        <input className="fin-input" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Not ekleyin" />
      </Field>
      <div className="fin-pill-toggle">
        {type === "income" ? (
          <>
            <button className={!recurring ? "active" : ""} onClick={() => setRecurring(false)}>Tek seferlik</button>
            <button className={recurring ? "active" : ""} onClick={() => setRecurring(true)}>Düzenli gelir</button>
          </>
        ) : (
          <>
            <button className={!fixed ? "active" : ""} onClick={() => setFixed(false)}>Değişken gider</button>
            <button className={fixed ? "active" : ""} onClick={() => setFixed(true)}>Sabit gider</button>
          </>
        )}
      </div>
      {error && <div style={{ color: "var(--red)", fontSize: 12.5 }}>{error}</div>}
      <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
        <button className="fin-btn fin-btn-primary" style={{ flex: 1, justifyContent: "center" }} onClick={submit}>{initial ? "Güncelle" : "Ekle"}</button>
        <button className="fin-btn fin-btn-ghost" onClick={onCancel}>Vazgeç</button>
      </div>
    </div>
  );
}

/* ---------------------------------- Sayfa: Dashboard ---------------------------------- */

function Dashboard({ transactions, budgets, goals, healthScore, setPage }) {
  const mKey = thisMonthKey();
  const thisMonthTx = transactions.filter((t) => monthKey(t.date) === mKey);
  const income = thisMonthTx.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const expense = thisMonthTx.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const savings = income - expense;
  const savingsRate = income > 0 ? (savings / income) * 100 : 0;
  const totalBalance = transactions.reduce((s, t) => s + (t.type === "income" ? t.amount : -t.amount), 0);

  const budgetTotal = Object.values(budgets).reduce((a, b) => a + b, 0);
  const spentInBudgetCats = thisMonthTx.filter((t) => t.type === "expense" && budgets[t.category] != null).reduce((s, t) => s + t.amount, 0);
  const budgetUsagePct = budgetTotal > 0 ? (spentInBudgetCats / budgetTotal) * 100 : 0;

  const catTotals = {};
  thisMonthTx.filter((t) => t.type === "expense").forEach((t) => { catTotals[t.category] = (catTotals[t.category] || 0) + t.amount; });
  const topCats = Object.entries(catTotals).sort((a, b) => b[1] - a[1]).slice(0, 4);

  const monthlySeries = useMemo(() => {
    const arr = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(); d.setMonth(d.getMonth() - i);
      const key = d.toISOString().slice(0, 7);
      const monthTx = transactions.filter((t) => monthKey(t.date) === key);
      const inc = monthTx.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
      const exp = monthTx.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
      arr.push({ ay: d.toLocaleDateString("tr-TR", { month: "short" }), Gelir: inc, Gider: exp });
    }
    return arr;
  }, [transactions]);

  const recent = [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div className="fin-card" style={{ background: "var(--ink)", color: "var(--bg)", border: "none" }}>
        <div className="fin-label" style={{ color: "var(--ink-soft)", opacity: 0.8 }}>Toplam Bakiye</div>
        <div className="fin-mono fin-serif" style={{ fontSize: 40, fontWeight: 600, margin: "4px 0 14px" }}>{fmtTRY(totalBalance)}</div>
        <div style={{ display: "flex", gap: 26, flexWrap: "wrap" }}>
          <div>
            <div style={{ fontSize: 11.5, opacity: 0.65, marginBottom: 2 }}>Bu ay gelir</div>
            <div className="fin-mono" style={{ fontSize: 15, fontWeight: 600 }}>{fmtTRY(income)}</div>
          </div>
          <div>
            <div style={{ fontSize: 11.5, opacity: 0.65, marginBottom: 2 }}>Bu ay gider</div>
            <div className="fin-mono" style={{ fontSize: 15, fontWeight: 600 }}>{fmtTRY(expense)}</div>
          </div>
          <div>
            <div style={{ fontSize: 11.5, opacity: 0.65, marginBottom: 2 }}>Bu ay tasarruf</div>
            <div className="fin-mono" style={{ fontSize: 15, fontWeight: 600, color: savings >= 0 ? "#7FE0B4" : "#F0776B" }}>{fmtTRY(savings)}</div>
          </div>
          <div>
            <div style={{ fontSize: 11.5, opacity: 0.65, marginBottom: 2 }}>Tasarruf oranı</div>
            <div className="fin-mono" style={{ fontSize: 15, fontWeight: 600 }}>%{savingsRate.toFixed(1)}</div>
          </div>
        </div>
      </div>

      <div className="fin-grid fin-grid-4">
        <div className="fin-card fin-card-tight">
          <div className="fin-label">Bütçe Kullanımı</div>
          <div className="fin-mono" style={{ fontSize: 20, fontWeight: 700, margin: "6px 0 8px" }}>%{budgetUsagePct.toFixed(0)}</div>
          <ProgressBar pct={budgetUsagePct} color={budgetUsagePct > 90 ? "var(--red)" : budgetUsagePct > 70 ? "var(--yellow)" : "var(--green)"} />
        </div>
        <div className="fin-card fin-card-tight">
          <div className="fin-label">Finansal Sağlık Skoru</div>
          <div className="fin-mono" style={{ fontSize: 20, fontWeight: 700, margin: "6px 0 8px" }}>{healthScore}/100</div>
          <ProgressBar pct={healthScore} color={healthScore > 70 ? "var(--green)" : healthScore > 40 ? "var(--yellow)" : "var(--red)"} />
        </div>
        <div className="fin-card fin-card-tight">
          <div className="fin-label">Aktif Hedefler</div>
          <div className="fin-mono" style={{ fontSize: 20, fontWeight: 700, margin: "6px 0 4px" }}>{goals.length}</div>
          <div className="fin-sub">toplam {fmtTRY(goals.reduce((s, g) => s + g.target, 0))} hedeflendi</div>
        </div>
        <div className="fin-card fin-card-tight">
          <div className="fin-label">En Çok Harcanan</div>
          <div style={{ fontSize: 15, fontWeight: 600, margin: "6px 0 2px" }}>{topCats[0]?.[0] || "—"}</div>
          <div className="fin-sub fin-mono">{topCats[0] ? fmtTRY(topCats[0][1]) : "veri yok"}</div>
        </div>
      </div>

      <div className="fin-grid fin-grid-2">
        <div className="fin-card">
          <h2 className="fin-h2">Aylık Gelir / Gider</h2>
          <p className="fin-sub" style={{ marginBottom: 10 }}>Son 6 ay</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={monthlySeries}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="ay" tick={{ fontSize: 12, fill: "var(--ink-soft)" }} axisLine={{ stroke: "var(--border)" }} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "var(--ink-soft)" }} axisLine={false} tickLine={false} width={44} />
              <Tooltip formatter={(v) => fmtTRY(v)} contentStyle={{ borderRadius: 10, border: "1px solid var(--border)", fontSize: 12.5 }} />
              <Line type="monotone" dataKey="Gelir" stroke="var(--green)" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="Gider" stroke="var(--red)" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="fin-card">
          <h2 className="fin-h2">Kategori Dağılımı</h2>
          <p className="fin-sub" style={{ marginBottom: 10 }}>Bu ay harcamaların</p>
          {topCats.length === 0 ? <EmptyState icon={PieIcon} text="Bu ay henüz harcama yok." /> : (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={Object.entries(catTotals).map(([name, value]) => ({ name, value }))} dataKey="value" nameKey="name" innerRadius={52} outerRadius={82} paddingAngle={2}>
                  {Object.entries(catTotals).map(([name]) => <Cell key={name} fill={CATEGORY_COLORS[name] || "#8A94A6"} />)}
                </Pie>
                <Tooltip formatter={(v) => fmtTRY(v)} contentStyle={{ borderRadius: 10, border: "1px solid var(--border)", fontSize: 12.5 }} />
                <Legend wrapperStyle={{ fontSize: 11.5 }} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      <div className="fin-grid fin-grid-2">
        <div className="fin-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <h2 className="fin-h2">Son İşlemler</h2>
            <button className="fin-btn fin-btn-ghost" style={{ padding: "6px 10px", fontSize: 12 }} onClick={() => setPage("gelirler")}>Tümü <ChevronRight size={13} /></button>
          </div>
          {recent.length === 0 ? <EmptyState icon={Wallet} text="Henüz işlem eklenmedi." /> : (
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {recent.map((t) => (
                <div key={t.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 2px", borderBottom: "1px solid var(--border)" }}>
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 500 }}>{t.name}</div>
                    <div className="fin-sub">{t.category} · {new Date(t.date).toLocaleDateString("tr-TR")}</div>
                  </div>
                  <div className="fin-mono" style={{ fontWeight: 600, color: t.type === "income" ? "var(--green)" : "var(--red)" }}>
                    {t.type === "income" ? "+" : "−"}{fmtTRY(t.amount)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="fin-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <h2 className="fin-h2">Tasarruf Hedefleri</h2>
            <button className="fin-btn fin-btn-ghost" style={{ padding: "6px 10px", fontSize: 12 }} onClick={() => setPage("hedefler")}>Tümü <ChevronRight size={13} /></button>
          </div>
          {goals.length === 0 ? <EmptyState icon={Target} text="Henüz hedef oluşturulmadı." /> : (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {goals.slice(0, 3).map((g) => {
                const pct = (g.current / g.target) * 100;
                return (
                  <div key={g.id}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 5 }}>
                      <span style={{ fontWeight: 500 }}>{g.name}</span>
                      <span className="fin-mono fin-sub">{fmtTRY(g.current)} / {fmtTRY(g.target)}</span>
                    </div>
                    <ProgressBar pct={pct} color="var(--blue)" />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------- Sayfa: Gelir / Gider Listesi ---------------------------------- */

function TransactionListPage({ type, transactions, categories, onAdd, onUpdate, onDelete }) {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const items = transactions.filter((t) => t.type === type).sort((a, b) => b.date.localeCompare(a.date));
  const total = items.reduce((s, t) => s + t.amount, 0);
  const isIncome = type === "income";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 className="fin-h1">{isIncome ? "Gelirler" : "Giderler"}</h1>
          <p className="fin-sub fin-mono" style={{ marginTop: 4 }}>Toplam: {fmtTRY(total)}</p>
        </div>
        <button className="fin-btn fin-btn-primary" onClick={() => { setEditing(null); setShowForm(true); }}>
          <Plus size={15} /> {isIncome ? "Gelir Ekle" : "Gider Ekle"}
        </button>
      </div>

      <div className="fin-card" style={{ padding: 0 }}>
        {items.length === 0 ? <EmptyState icon={isIncome ? TrendingUp : TrendingDown} text={`Henüz ${isIncome ? "gelir" : "gider"} eklenmedi.`} /> : (
          <table className="fin-table">
            <thead>
              <tr>
                <th>Ad</th><th>Kategori</th><th>Tarih</th><th>{isIncome ? "Tür" : "Ödeme"}</th><th style={{ textAlign: "right" }}>Tutar</th><th></th>
              </tr>
            </thead>
            <tbody>
              {items.map((t) => (
                <tr key={t.id}>
                  <td>
                    <div style={{ fontWeight: 500 }}>{t.name}</div>
                    {t.description && <div className="fin-sub">{t.description}</div>}
                  </td>
                  <td><Badge tone="blue">{t.category}</Badge></td>
                  <td className="fin-sub">{new Date(t.date).toLocaleDateString("tr-TR")}</td>
                  <td className="fin-sub">{isIncome ? (t.recurring ? "Düzenli" : "Tek seferlik") : t.paymentMethod}</td>
                  <td className="fin-mono" style={{ textAlign: "right", fontWeight: 600, color: isIncome ? "var(--green)" : "var(--red)" }}>{fmtTRY(t.amount)}</td>
                  <td>
                    <div style={{ display: "flex", gap: 4, justifyContent: "flex-end" }}>
                      <button className="fin-btn fin-btn-ghost fin-btn-icon" onClick={() => { setEditing(t); setShowForm(true); }}><Pencil size={14} /></button>
                      <button className="fin-btn fin-btn-danger fin-btn-icon" onClick={() => onDelete(t.id)}><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showForm && (
        <Modal title={editing ? "İşlemi Düzenle" : (isIncome ? "Yeni Gelir" : "Yeni Gider")} onClose={() => setShowForm(false)}>
          <TransactionForm
            type={type} categories={categories} initial={editing}
            onSave={(tx) => { editing ? onUpdate(tx) : onAdd(tx); setShowForm(false); }}
            onCancel={() => setShowForm(false)}
          />
        </Modal>
      )}
    </div>
  );
}

/* ---------------------------------- Sayfa: Bütçeler ---------------------------------- */

function BudgetPage({ budgets, setBudgets, transactions }) {
  const [editCat, setEditCat] = useState(null);
  const [amount, setAmount] = useState("");
  const mKey = thisMonthKey();
  const spentByCategory = {};
  transactions.filter((t) => t.type === "expense" && monthKey(t.date) === mKey).forEach((t) => {
    spentByCategory[t.category] = (spentByCategory[t.category] || 0) + t.amount;
  });

  const saveBudget = (cat) => {
    const val = parseFloat(amount);
    if (!val || val <= 0) return;
    setBudgets({ ...budgets, [cat]: val });
    setEditCat(null); setAmount("");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div>
        <h1 className="fin-h1">Bütçeler</h1>
        <p className="fin-sub" style={{ marginTop: 4 }}>Kategori bazlı aylık bütçe belirle, harcamalarını karşılaştır.</p>
      </div>

      <div className="fin-grid fin-grid-2">
        {EXPENSE_CATEGORIES.map((cat) => {
          const budget = budgets[cat];
          const spent = spentByCategory[cat] || 0;
          const pct = budget ? (spent / budget) * 100 : 0;
          const over = pct >= 100;
          const near = pct >= 80 && pct < 100;
          return (
            <div className="fin-card fin-card-tight" key={cat}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{cat}</div>
                {budget ? (
                  over ? <Badge tone="red"><AlertTriangle size={11} /> Aşıldı</Badge>
                  : near ? <Badge tone="yellow"><AlertTriangle size={11} /> Yaklaşıyor</Badge>
                  : <Badge tone="green"><CheckCircle2 size={11} /> Kontrolde</Badge>
                ) : <Badge tone="blue">Bütçe yok</Badge>}
              </div>

              {budget ? (
                <>
                  <div className="fin-mono fin-sub" style={{ margin: "8px 0 6px" }}>{fmtTRY(spent)} / {fmtTRY(budget)} — %{pct.toFixed(0)} kullanıldı</div>
                  <ProgressBar pct={pct} color={over ? "var(--red)" : near ? "var(--yellow)" : "var(--green)"} />
                </>
              ) : (
                <div className="fin-sub" style={{ margin: "8px 0" }}>Bu kategori için henüz bütçe belirlenmedi.</div>
              )}

              {editCat === cat ? (
                <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
                  <input className="fin-input fin-mono" type="number" autoFocus placeholder="Tutar" value={amount} onChange={(e) => setAmount(e.target.value)} />
                  <button className="fin-btn fin-btn-primary" onClick={() => saveBudget(cat)}>Kaydet</button>
                </div>
              ) : (
                <button className="fin-btn fin-btn-ghost" style={{ marginTop: 10, fontSize: 12 }} onClick={() => { setEditCat(cat); setAmount(budget || ""); }}>
                  {budget ? "Bütçeyi Düzenle" : "Bütçe Belirle"}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------------------------- Sayfa: Hedefler ---------------------------------- */

function GoalsPage({ goals, setGoals }) {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [name, setName] = useState(""); const [target, setTarget] = useState(""); const [current, setCurrent] = useState(""); const [deadline, setDeadline] = useState("");

  const openNew = () => { setEditing(null); setName(""); setTarget(""); setCurrent(""); setDeadline(""); setShowForm(true); };
  const openEdit = (g) => { setEditing(g); setName(g.name); setTarget(g.target); setCurrent(g.current); setDeadline(g.deadline); setShowForm(true); };

  const save = () => {
    if (!name.trim() || !target) return;
    const g = { id: editing?.id || uid(), name: name.trim(), target: parseFloat(target), current: parseFloat(current) || 0, deadline };
    setGoals(editing ? goals.map((x) => (x.id === g.id ? g : x)) : [...goals, g]);
    setShowForm(false);
  };
  const remove = (id) => setGoals(goals.filter((g) => g.id !== id));
  const addFunds = (id, amt) => setGoals(goals.map((g) => g.id === id ? { ...g, current: Math.max(0, g.current + amt) } : g));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 className="fin-h1">Tasarruf Hedefleri</h1>
          <p className="fin-sub" style={{ marginTop: 4 }}>{goals.length} aktif hedef</p>
        </div>
        <button className="fin-btn fin-btn-primary" onClick={openNew}><Plus size={15} /> Hedef Ekle</button>
      </div>

      {goals.length === 0 ? <div className="fin-card"><EmptyState icon={Target} text="Henüz hedef oluşturmadın." /></div> : (
        <div className="fin-grid fin-grid-3">
          {goals.map((g) => {
            const pct = Math.min(100, (g.current / g.target) * 100);
            const remaining = Math.max(0, g.target - g.current);
            return (
              <div className="fin-card" key={g.id}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>{g.name}</div>
                  <div style={{ display: "flex", gap: 2 }}>
                    <button className="fin-btn fin-btn-ghost fin-btn-icon" onClick={() => openEdit(g)}><Pencil size={13} /></button>
                    <button className="fin-btn fin-btn-danger fin-btn-icon" onClick={() => remove(g.id)}><Trash2 size={13} /></button>
                  </div>
                </div>
                <div className="fin-mono fin-serif" style={{ fontSize: 22, fontWeight: 600, margin: "10px 0 2px" }}>%{pct.toFixed(1)}</div>
                <ProgressBar pct={pct} color="var(--blue)" />
                <div className="fin-mono fin-sub" style={{ marginTop: 8 }}>{fmtTRY(g.current)} / {fmtTRY(g.target)}</div>
                <div className="fin-sub" style={{ marginTop: 2 }}>Kalan: {fmtTRY(remaining)} {g.deadline && `· Hedef tarih: ${new Date(g.deadline).toLocaleDateString("tr-TR")}`}</div>
                <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
                  <button className="fin-btn fin-btn-ghost" style={{ flex: 1, justifyContent: "center", fontSize: 12 }} onClick={() => addFunds(g.id, 500)}>+500 TL</button>
                  <button className="fin-btn fin-btn-ghost" style={{ flex: 1, justifyContent: "center", fontSize: 12 }} onClick={() => addFunds(g.id, 1000)}>+1.000 TL</button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showForm && (
        <Modal title={editing ? "Hedefi Düzenle" : "Yeni Hedef"} onClose={() => setShowForm(false)}>
          <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
            <Field label="Hedef adı"><input className="fin-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="örn. Laptop" /></Field>
            <div className="fin-grid fin-grid-2">
              <Field label="Hedef tutar (TL)"><input className="fin-input fin-mono" type="number" value={target} onChange={(e) => setTarget(e.target.value)} /></Field>
              <Field label="Biriken (TL)"><input className="fin-input fin-mono" type="number" value={current} onChange={(e) => setCurrent(e.target.value)} /></Field>
            </div>
            <Field label="Hedef tarihi (opsiyonel)"><input className="fin-input" type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} /></Field>
            <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
              <button className="fin-btn fin-btn-primary" style={{ flex: 1, justifyContent: "center" }} onClick={save}>{editing ? "Güncelle" : "Ekle"}</button>
              <button className="fin-btn fin-btn-ghost" onClick={() => setShowForm(false)}>Vazgeç</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ---------------------------------- Sayfa: Finansal Analiz ---------------------------------- */

function AnalysisPage({ transactions }) {
  const [range, setRange] = useState("Bu ay");
  const ranges = ["Bu ay", "Son 3 ay", "Son 6 ay", "Bu yıl"];

  const filtered = useMemo(() => {
    const now = new Date();
    return transactions.filter((t) => {
      const d = new Date(t.date);
      if (range === "Bu ay") return monthKey(t.date) === thisMonthKey();
      if (range === "Son 3 ay") { const c = new Date(); c.setMonth(c.getMonth() - 3); return d >= c; }
      if (range === "Son 6 ay") { const c = new Date(); c.setMonth(c.getMonth() - 6); return d >= c; }
      if (range === "Bu yıl") return d.getFullYear() === now.getFullYear();
      return true;
    });
  }, [transactions, range]);

  const income = filtered.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const expense = filtered.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const net = income - expense;
  const savingsRate = income > 0 ? (net / income) * 100 : 0;
  const expenseTx = filtered.filter((t) => t.type === "expense");
  const fixedTotal = expenseTx.filter((t) => t.fixed).reduce((s, t) => s + t.amount, 0);
  const variableTotal = expenseTx.filter((t) => !t.fixed).reduce((s, t) => s + t.amount, 0);
  const fixedPct = expense > 0 ? (fixedTotal / expense) * 100 : 0;

  const catTotals = {};
  expenseTx.forEach((t) => { catTotals[t.category] = (catTotals[t.category] || 0) + t.amount; });
  const topCat = Object.entries(catTotals).sort((a, b) => b[1] - a[1])[0];
  const barData = Object.entries(catTotals).sort((a, b) => b[1] - a[1]).map(([name, value]) => ({ name, Tutar: value }));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
        <h1 className="fin-h1">Finansal Analiz</h1>
        <div className="fin-pill-toggle" style={{ width: "auto" }}>
          {ranges.map((r) => <button key={r} className={range === r ? "active" : ""} onClick={() => setRange(r)}>{r}</button>)}
        </div>
      </div>

      <div className="fin-grid fin-grid-4">
        <div className="fin-card fin-card-tight"><div className="fin-label">Toplam Gelir</div><div className="fin-mono" style={{ fontSize: 18, fontWeight: 700, color: "var(--green)", marginTop: 6 }}>{fmtTRY(income)}</div></div>
        <div className="fin-card fin-card-tight"><div className="fin-label">Toplam Gider</div><div className="fin-mono" style={{ fontSize: 18, fontWeight: 700, color: "var(--red)", marginTop: 6 }}>{fmtTRY(expense)}</div></div>
        <div className="fin-card fin-card-tight"><div className="fin-label">Net Bakiye</div><div className="fin-mono" style={{ fontSize: 18, fontWeight: 700, marginTop: 6 }}>{fmtTRY(net)}</div></div>
        <div className="fin-card fin-card-tight"><div className="fin-label">Tasarruf Oranı</div><div className="fin-mono" style={{ fontSize: 18, fontWeight: 700, marginTop: 6 }}>%{savingsRate.toFixed(1)}</div></div>
      </div>

      <div className="fin-card">
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
          <Sparkles size={15} style={{ color: "var(--blue)" }} />
          <span style={{ fontWeight: 600, fontSize: 14 }}>İçgörü</span>
        </div>
        <p className="fin-sub" style={{ fontSize: 13.5, lineHeight: 1.6 }}>
          {topCat
            ? `Harcamalarının %${((topCat[1] / (expense || 1)) * 100).toFixed(0)}'i ${topCat[0]} kategorisinden oluşuyor. Sabit giderlerin toplam harcamanın %${fixedPct.toFixed(0)}'ini oluşturuyor; kalan %${(100 - fixedPct).toFixed(0)} değişken giderlerden geliyor.`
            : "Seçilen dönemde henüz harcama verisi bulunmuyor."}
        </p>
      </div>

      <div className="fin-grid fin-grid-2">
        <div className="fin-card">
          <h2 className="fin-h2">Kategoriye Göre Harcama</h2>
          {barData.length === 0 ? <EmptyState icon={PieIcon} text="Veri bulunamadı." /> : (
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={barData} layout="vertical" margin={{ left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: "var(--ink-soft)" }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" width={90} tick={{ fontSize: 11.5, fill: "var(--ink-soft)" }} axisLine={false} tickLine={false} />
                <Tooltip formatter={(v) => fmtTRY(v)} contentStyle={{ borderRadius: 10, border: "1px solid var(--border)", fontSize: 12.5 }} />
                <Bar dataKey="Tutar" radius={[0, 6, 6, 0]}>
                  {barData.map((d) => <Cell key={d.name} fill={CATEGORY_COLORS[d.name] || "#8A94A6"} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
        <div className="fin-card">
          <h2 className="fin-h2">Sabit / Değişken Gider Oranı</h2>
          {expense === 0 ? <EmptyState icon={PieIcon} text="Veri bulunamadı." /> : (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={[{ name: "Sabit Gider", value: fixedTotal }, { name: "Değişken Gider", value: variableTotal }]} dataKey="value" nameKey="name" innerRadius={55} outerRadius={88} paddingAngle={3}>
                  <Cell fill="var(--blue)" /><Cell fill="var(--yellow)" />
                </Pie>
                <Tooltip formatter={(v) => fmtTRY(v)} contentStyle={{ borderRadius: 10, border: "1px solid var(--border)", fontSize: 12.5 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------- Sayfa: Finansal Okuryazarlık ---------------------------------- */

function LiteracyPage() {
  const [level, setLevel] = useState("Başlangıç");
  const [openIdx, setOpenIdx] = useState(0);
  const topics = LITERACY_CONTENT[level];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div>
        <h1 className="fin-h1">Finansal Okuryazarlık</h1>
        <p className="fin-sub" style={{ marginTop: 4 }}>Kavramları seviyene göre öğren, örneklerle pekiştir.</p>
      </div>
      <div className="fin-pill-toggle" style={{ maxWidth: 420 }}>
        {Object.keys(LITERACY_CONTENT).map((l) => (
          <button key={l} className={level === l ? "active" : ""} onClick={() => { setLevel(l); setOpenIdx(0); }}>{l}</button>
        ))}
      </div>
      <div className="fin-card">
        {topics.map((topic, i) => (
          <div className="fin-accordion-item" key={topic.t}>
            <div className="fin-accordion-header" onClick={() => setOpenIdx(openIdx === i ? -1 : i)}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span className="fin-mono" style={{ fontSize: 12, color: "var(--ink-soft)", width: 20 }}>{String(i + 1).padStart(2, "0")}</span>
                <span style={{ fontWeight: 600, fontSize: 14.5 }}>{topic.t}</span>
              </div>
              <ChevronRight size={16} style={{ transform: openIdx === i ? "rotate(90deg)" : "none", transition: "transform .15s ease", color: "var(--ink-soft)" }} />
            </div>
            {openIdx === i && (
              <div style={{ padding: "0 4px 18px 30px", display: "flex", flexDirection: "column", gap: 10 }}>
                <p style={{ fontSize: 13.5, lineHeight: 1.65, margin: 0, color: "var(--ink)" }}>{topic.body}</p>
                <div style={{ background: "var(--blue-bg)", borderRadius: 10, padding: "10px 12px" }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "var(--blue)", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 3 }}>Örnek</div>
                  <div style={{ fontSize: 13, color: "var(--ink)", lineHeight: 1.55 }}>{topic.example}</div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------- Sayfa: Testler ---------------------------------- */

function QuizPage() {
  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const q = QUIZ_QUESTIONS[qIdx];

  const choose = (i) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === q.correct) setScore((s) => s + 1);
  };
  const next = () => {
    if (qIdx + 1 >= QUIZ_QUESTIONS.length) setFinished(true);
    else { setQIdx(qIdx + 1); setSelected(null); }
  };
  const restart = () => { setQIdx(0); setSelected(null); setScore(0); setFinished(false); };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div>
        <h1 className="fin-h1">Finansal Mini Testler</h1>
        <p className="fin-sub" style={{ marginTop: 4 }}>Öğrendiklerini test et.</p>
      </div>

      <div className="fin-card" style={{ maxWidth: 560 }}>
        {finished ? (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div className="fin-mono fin-serif" style={{ fontSize: 40, fontWeight: 700 }}>{score}/{QUIZ_QUESTIONS.length}</div>
            <p className="fin-sub" style={{ margin: "10px 0 18px" }}>
              {score === QUIZ_QUESTIONS.length ? "Mükemmel! Tüm soruları doğru bildin." : score >= QUIZ_QUESTIONS.length / 2 ? "İyi iş çıkardın, gözden kaçırdığın konulara tekrar bakabilirsin." : "Finansal Okuryazarlık bölümünden konuları tekrar gözden geçirmeni öneririz."}
            </p>
            <button className="fin-btn fin-btn-primary" onClick={restart}>Tekrar Başla</button>
          </div>
        ) : (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
              <span className="fin-sub">Soru {qIdx + 1} / {QUIZ_QUESTIONS.length}</span>
              <span className="fin-sub fin-mono">Skor: {score}</span>
            </div>
            <div className="fin-progress-track" style={{ marginBottom: 18 }}>
              <div className="fin-progress-fill" style={{ width: `${((qIdx) / QUIZ_QUESTIONS.length) * 100}%`, background: "var(--blue)" }} />
            </div>
            <h2 className="fin-h2" style={{ marginBottom: 14 }}>{q.q}</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {q.options.map((opt, i) => {
                let bg = "var(--surface-2)", border = "var(--border)", fg = "var(--ink)";
                if (selected !== null) {
                  if (i === q.correct) { bg = "var(--green-bg)"; border = "var(--green)"; fg = "var(--green)"; }
                  else if (i === selected) { bg = "var(--red-bg)"; border = "var(--red)"; fg = "var(--red)"; }
                }
                return (
                  <button key={i} onClick={() => choose(i)} style={{ textAlign: "left", padding: "11px 14px", borderRadius: 10, border: `1px solid ${border}`, background: bg, color: fg, fontSize: 13.5, cursor: selected === null ? "pointer" : "default", fontFamily: "inherit", fontWeight: 500 }}>
                    {opt}
                  </button>
                );
              })}
            </div>
            {selected !== null && (
              <div style={{ marginTop: 14, padding: "10px 12px", background: "var(--blue-bg)", borderRadius: 10, fontSize: 13, color: "var(--ink)", lineHeight: 1.5 }}>
                {q.explain}
              </div>
            )}
            {selected !== null && (
              <button className="fin-btn fin-btn-primary" style={{ marginTop: 16, width: "100%", justifyContent: "center" }} onClick={next}>
                {qIdx + 1 >= QUIZ_QUESTIONS.length ? "Sonucu Gör" : "Sonraki Soru"}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------- Sayfa: Finansal Sözlük ---------------------------------- */

function DictionaryPage() {
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("Tümü");
  const cats = ["Tümü", ...Object.keys(LITERACY_CONTENT)];
  const filtered = DICTIONARY_TERMS.filter((t) =>
    (filterCat === "Tümü" || t.category === filterCat) &&
    (t.term.toLowerCase().includes(search.toLowerCase()) || t.def.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div>
        <h1 className="fin-h1">Finansal Sözlük</h1>
        <p className="fin-sub" style={{ marginTop: 4 }}>{DICTIONARY_TERMS.length} terim</p>
      </div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <div style={{ position: "relative", flex: 1, minWidth: 220 }}>
          <Search size={15} style={{ position: "absolute", left: 11, top: 10, color: "var(--ink-soft)" }} />
          <input className="fin-input" style={{ paddingLeft: 34 }} placeholder="Terim ara..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select className="fin-select" style={{ width: "auto" }} value={filterCat} onChange={(e) => setFilterCat(e.target.value)}>
          {cats.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="fin-grid fin-grid-2">
        {filtered.map((t) => (
          <div className="fin-card fin-card-tight" key={t.term}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <span style={{ fontWeight: 700, fontSize: 14 }}>{t.term}</span>
              <Badge tone="blue">{t.category}</Badge>
            </div>
            <p className="fin-sub" style={{ fontSize: 13, lineHeight: 1.55, margin: 0 }}>{t.def}</p>
          </div>
        ))}
        {filtered.length === 0 && <EmptyState icon={Library} text="Aramanla eşleşen terim bulunamadı." />}
      </div>
    </div>
  );
}

/* ---------------------------------- Sayfa: Ayarlar ---------------------------------- */

function SettingsPage({ darkMode, setDarkMode, onReset }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 520 }}>
      <h1 className="fin-h1">Ayarlar</h1>
      <div className="fin-card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontWeight: 600, fontSize: 14 }}>Karanlık Mod</div>
          <div className="fin-sub">Arayüz temasını değiştir.</div>
        </div>
        <button className="fin-btn fin-btn-ghost fin-btn-icon" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? <Sun size={17} /> : <Moon size={17} />}
        </button>
      </div>
      <div className="fin-card">
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>Veri ve Gizlilik</div>
        <p className="fin-sub" style={{ lineHeight: 1.6 }}>
          Bu demo sürümde veriler yalnızca tarayıcı oturumunda tutulur; hiçbir gerçek banka hesabına bağlanılmaz veya para transferi yapılmaz. Sayfa yenilendiğinde girilen veriler sıfırlanır.
        </p>
      </div>
      <div className="fin-card">
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 8 }}>Demo Verisini Sıfırla</div>
        <button className="fin-btn fin-btn-danger" style={{ border: "1px solid var(--border)" }} onClick={onReset}>Tüm verileri sıfırla</button>
      </div>
    </div>
  );
}

/* ---------------------------------- Ana Uygulama ---------------------------------- */

const NAV = [
  { group: "Genel", items: [
    { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  ]},
  { group: "Finans", items: [
    { key: "gelirler", label: "Gelirler", icon: TrendingUp },
    { key: "giderler", label: "Giderler", icon: TrendingDown },
    { key: "butceler", label: "Bütçeler", icon: Wallet },
    { key: "hedefler", label: "Tasarruf Hedefleri", icon: Target },
    { key: "analiz", label: "Finansal Analiz", icon: PieIcon },
  ]},
  { group: "Öğren", items: [
    { key: "okuryazarlik", label: "Finansal Okuryazarlık", icon: BookOpen },
    { key: "testler", label: "Testler", icon: HelpCircle },
    { key: "sozluk", label: "Finansal Sözlük", icon: Library },
  ]},
  { group: "Sistem", items: [
    { key: "ayarlar", label: "Ayarlar", icon: SettingsIcon },
  ]},
];

const PAGE_TITLES = {
  dashboard: "Dashboard", gelirler: "Gelirler", giderler: "Giderler", butceler: "Bütçeler",
  hedefler: "Tasarruf Hedefleri", analiz: "Finansal Analiz", okuryazarlik: "Finansal Okuryazarlık",
  testler: "Testler", sozluk: "Finansal Sözlük", ayarlar: "Ayarlar",
};

export default function FinansApp() {
  const [page, setPage] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [transactions, setTransactions] = useState(seedTransactions());
  const [budgets, setBudgets] = useState(seedBudgets());
  const [goals, setGoals] = useState(seedGoals());

  const addTx = (tx) => setTransactions((prev) => [...prev, tx]);
  const updateTx = (tx) => setTransactions((prev) => prev.map((t) => (t.id === tx.id ? tx : t)));
  const deleteTx = (id) => setTransactions((prev) => prev.filter((t) => t.id !== id));
  const resetAll = () => { setTransactions(seedTransactions()); setBudgets(seedBudgets()); setGoals(seedGoals()); };

  const healthScore = useMemo(() => {
    const mKey = thisMonthKey();
    const monthTx = transactions.filter((t) => monthKey(t.date) === mKey);
    const income = monthTx.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const expense = monthTx.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    const savingsRate = income > 0 ? (income - expense) / income : 0;
    const savingsScore = Math.max(0, Math.min(40, (savingsRate / 0.2) * 40));

    const budgetCats = Object.keys(budgets);
    let disciplineScore = 25;
    if (budgetCats.length > 0) {
      const spent = {};
      monthTx.filter((t) => t.type === "expense").forEach((t) => { spent[t.category] = (spent[t.category] || 0) + t.amount; });
      const withinBudget = budgetCats.filter((c) => (spent[c] || 0) <= budgets[c]).length;
      disciplineScore = (withinBudget / budgetCats.length) * 30;
    }

    const emergencyGoal = goals.find((g) => g.name.toLowerCase().includes("acil"));
    const emergencyScore = emergencyGoal ? Math.min(15, (emergencyGoal.current / emergencyGoal.target) * 15) : 0;

    const hasRecurringIncome = transactions.some((t) => t.type === "income" && t.recurring);
    const consistencyScore = hasRecurringIncome ? 15 : 5;

    return Math.round(Math.max(0, Math.min(100, savingsScore + disciplineScore + emergencyScore + consistencyScore)));
  }, [transactions, budgets, goals]);

  const renderPage = () => {
    switch (page) {
      case "dashboard": return <Dashboard transactions={transactions} budgets={budgets} goals={goals} healthScore={healthScore} setPage={setPage} />;
      case "gelirler": return <TransactionListPage type="income" transactions={transactions} categories={INCOME_CATEGORIES} onAdd={addTx} onUpdate={updateTx} onDelete={deleteTx} />;
      case "giderler": return <TransactionListPage type="expense" transactions={transactions} categories={EXPENSE_CATEGORIES} onAdd={addTx} onUpdate={updateTx} onDelete={deleteTx} />;
      case "butceler": return <BudgetPage budgets={budgets} setBudgets={setBudgets} transactions={transactions} />;
      case "hedefler": return <GoalsPage goals={goals} setGoals={setGoals} />;
      case "analiz": return <AnalysisPage transactions={transactions} />;
      case "okuryazarlik": return <LiteracyPage />;
      case "testler": return <QuizPage />;
      case "sozluk": return <DictionaryPage />;
      case "ayarlar": return <SettingsPage darkMode={darkMode} setDarkMode={setDarkMode} onReset={resetAll} />;
      default: return null;
    }
  };

  return (
    <div className="fin-root" data-theme={darkMode ? "dark" : "light"}>
      <style>{GLOBAL_CSS}</style>
      <div className="fin-shell">
        <aside className={`fin-sidebar ${sidebarOpen ? "open" : ""}`}>
          <div className="fin-sidebar-header">
            <div className="fin-logo-mark"><Wallet size={17} color="var(--bg)" /></div>
            <div>
              <div className="fin-serif" style={{ fontWeight: 700, fontSize: 15, lineHeight: 1.1 }}>Bütçe Defteri</div>
              <div style={{ fontSize: 10.5, color: "var(--ink-soft)" }}>Kişisel Finans</div>
            </div>
          </div>
          {NAV.map((group) => (
            <div key={group.group}>
              <div className="fin-nav-group-label">{group.group}</div>
              {group.items.map((item) => (
                <button key={item.key} className={`fin-nav-item ${page === item.key ? "active" : ""}`} onClick={() => { setPage(item.key); setSidebarOpen(false); }}>
                  <item.icon size={16} /> {item.label}
                </button>
              ))}
            </div>
          ))}
        </aside>

        <main className="fin-main">
          <div className="fin-topbar">
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <button className="fin-btn fin-btn-ghost fin-btn-icon" style={{ display: "none" }} onClick={() => setSidebarOpen(!sidebarOpen)}><Menu size={17} /></button>
              <span className="fin-sub" style={{ fontSize: 12.5 }}>{PAGE_TITLES[page]}</span>
            </div>
            <button className="fin-btn fin-btn-ghost fin-btn-icon" onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
          <div className="fin-content">{renderPage()}</div>
        </main>
      </div>
    </div>
  );
}
