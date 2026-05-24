# SAFARII PRESENTATION — ملف مرجعي شامل

> **المشروع:** عرض مناقشة مشروع التخرج — منصة Safarii للنقل البري الذكي  
> **الموقع:** `c:\Users\thinkpad l15\Desktop\test\ppt\Nouveau dossier\ppttt`  
> **تشغيل المشروع:** `npm run dev` → http://localhost:5173/

---

## 1. نظرة عامة على المشروع

منصة عرض تقديمي (Presentation) مبنية بـ React + Vite + Tailwind CSS، تعمل كـ slideshow تفاعلي بتصميم Apple Keynote مُستوحى، مع اتجاه عربي RTL، وانتقالات سينمائية.

### المكدس التقني
| الأداة | الإصدار | الدور |
|---|---|---|
| React | 19.x | UI framework |
| Vite | 8.x | Build tool / dev server |
| Tailwind CSS | 3.4.x | Utility CSS |
| Framer Motion | 12.x | Animations |
| Lucide React | 1.16.x | Icons |
| GSAP | 3.15.x | Advanced animations |

---

## 2. هيكل المجلدات

```
ppttt/
├── src/
│   ├── App.jsx                  ← التطبيق الرئيسي + نظام التنقل + keyboard shortcuts
│   ├── App.css                  ← أنماط خاصة بالتطبيق
│   ├── index.css                ← Design system + CSS classes مخصصة
│   ├── main.jsx                 ← نقطة الدخول
│   │
│   ├── components/
│   │   ├── TopNav.jsx           ← شريط التنقل العلوي (عنوان الشريحة + رقم)
│   │   ├── DotRail.jsx          ← نقاط التنقل السفلية (دائماً مرئية)
│   │   ├── ProgressRail.jsx     ← شريط التقدم الجانبي (يُخفى مع H)
│   │   ├── PresenterMode.jsx    ← وضع المقدّم (P لتفعيل)
│   │   ├── GlassCard.jsx        ← بطاقة زجاجية قابلة للاستخدام
│   │   ├── MetricCard.jsx       ← بطاقة مقياس/رقم
│   │   └── SectionTitle.jsx     ← عنوان القسم مع eyebrow chip
│   │
│   ├── slides/                  ← مكوّن لكل شريحة
│   │   ├── Cover.jsx            ← 01 - الغلاف
│   │   ├── Problem.jsx          ← 02 - المشكلة والحل
│   │   ├── Innovation.jsx       ← 03 - الجوانب الابتكارية
│   │   ├── Market.jsx           ← 04 - تحليل السوق
│   │   ├── ProductionPlan.jsx   ← 05 - خطة الإنتاج
│   │   ├── Finance.jsx          ← 06 - التكاليف والإيرادات
│   │   ├── BusinessModelCanvas.jsx ← 07 - نموذج الأعمال BMC
│   │   ├── Prototype.jsx        ← 08 - النموذج الأولي
│   │   ├── Certificates.jsx     ← 09 - الشهادات والأنشطة
│   │   ├── Solution.jsx         ← (stub - غير مُستخدم حالياً)
│   │   ├── Closing.jsx          ← (stub - غير مُستخدم حالياً)
│   │   └── Finance.jsx          ← 06 - المالية
│   │
│   ├── data/
│   │   ├── slides.js            ← سجل الشرائح (الترتيب + المكوّنات)
│   │   ├── content.js           ← بوابة الوصول لجميع محتويات JSON
│   │   ├── content-slides.json  ← metadata كل شريحة (title, section, notes)
│   │   ├── content-cover.json   ← محتوى الغلاف
│   │   ├── content-problem-solution.json ← المشكلة والحل (5 أزواج)
│   │   ├── content-innovation.json ← الجوانب الابتكارية (10 عناصر)
│   │   ├── content-market.json  ← تحليل السوق
│   │   ├── content-production-plan.json ← خطة الإنتاج
│   │   ├── content-finance.json ← البيانات المالية
│   │   ├── content-business-model-canvas.json ← BMC (9 خانات)
│   │   ├── content-prototype.json ← لقطات النموذج الأولي
│   │   ├── content-certificates.json ← الشهادات (4 صور JPG)
│   │   ├── content-solution.json ← (stub)
│   │   └── content-ui.json      ← نصوص عامة للواجهة
│   │
│   └── assets/
│       ├── logo/LOGO.png        ← شعار Safarii (PNG مع خلفية بيضاء)
│       ├── hero.png             ← صورة رئيسية
│       ├── certificates/        ← صور الشهادات (4 ملفات JPG)
│       └── prototype/           ← لقطات شاشة النموذج الأولي
│
├── tailwind.config.js           ← Design tokens / ألوان مخصصة
├── vite.config.js               ← إعداد Vite
├── package.json                 ← التبعيات
└── PROJECT_REFERENCE.md         ← هذا الملف
```

---

## 3. نظام الألوان (Design Tokens)

```js
// tailwind.config.js → theme.extend.colors.safarii
{
  void:    '#020604',   // أعمق خلفية
  night:   '#04110c',   // خلفية الشريحة
  pine:    '#061410',   // خلفية فاتحة
  emerald: '#0f3d2e',   // لهجة خضراء داكنة
  leaf:    '#1f7a55',   // أخضر متوسط
  mint:    '#78f5bd',   // اللون الأساسي ← الأكثر استخداماً
  gold:    '#d8b35c',   // ذهبي للتمييز
  ivory:   '#f0ede4',   // لون النص الرئيسي
  smoke:   '#7a9485',   // نص ثانوي
  slate:   '#3a5247',   // حدود داكنة
}
```

**ألوان إضافية مستخدمة في الشرائح (inline):**
- أحمر المشاكل: `rgba(239,68,68,x)` → Tailwind `red-400/500`
- أزرق الحجز: `rgba(96,165,250,x)` → `blue`
- سيان التتبع: `rgba(34,211,238,x)` → `cyan`
- بنفسج AI: `rgba(167,139,250,x)` → `purple`

---

## 4. الـ CSS Classes المخصصة

```css
.deck-slide        ← حاوية الشريحة (border, rounded-3xl, background)
.deck-grid         ← grid داخل الشريحة
.glass-panel       ← لوحة زجاجية شفافة
.glass-panel--subtle  ← زجاجية أكثر تعتيماً
.glass-panel--mint ← زجاجية بلون أخضر
.glass-panel--gold ← زجاجية بلون ذهبي
.eyebrow-chip      ← chip صغير لعنوان القسم (مثل "02 · المشكلة")
.arabic            ← خط Noto Naskh Arabic
.ltr-inline        ← كلمات إنجليزية داخل سياق RTL
.soft-grid         ← شبكة خلفية خفيفة
.asset-plate       ← إطار للصور والوسائط
.card-item         ← بطاقة داخلية صغيرة
.accent-line-mint  ← خط أخضر لليمين (RTL)
.accent-line-gold  ← خط ذهبي لليمين
.section-label     ← نص تسمية القسم
```

---

## 5. نظام التنقل وختصارات لوحة المفاتيح

```
→  أو  ArrowRight  ← الشريحة التالية
←  أو  ArrowLeft   ← الشريحة السابقة
H                  ← إخفاء/إظهار شريط التنقل
P  أو  Escape      ← فتح/إغلاق وضع المقدّم (Presenter Mode)
R                  ← العودة لأول شريحة
F                  ← الدخول/الخروج من وضع الشاشة الكاملة
```

---

## 6. قائمة الشرائح التسع

| # | المعرّف | المكوّن | عنوان الشريحة | ملف المحتوى |
|---|---|---|---|---|
| 01 | `cover` | `Cover.jsx` | الغلاف | `content-cover.json` |
| 02 | `problem-solution` | `Problem.jsx` | المشكلة والحل | `content-problem-solution.json` |
| 03 | `innovation` | `Innovation.jsx` | الجوانب الابتكارية | `content-innovation.json` |
| 04 | `market` | `Market.jsx` | تحليل السوق | `content-market.json` |
| 05 | `production-plan` | `ProductionPlan.jsx` | خطة الإنتاج | `content-production-plan.json` |
| 06 | `finance` | `Finance.jsx` | التكاليف والإيرادات | `content-finance.json` |
| 07 | `business-model-canvas` | `BusinessModelCanvas.jsx` | نموذج الأعمال BMC | `content-business-model-canvas.json` |
| 08 | `prototype` | `Prototype.jsx` | النموذج الأولي | `content-prototype.json` |
| 09 | `certificates` | `Certificates.jsx` | الشهادات | `content-certificates.json` |

لإضافة شريحة جديدة:
1. أنشئ `src/slides/NewSlide.jsx`
2. أنشئ `src/data/content-new-slide.json`
3. أضف المحتوى في `src/data/content.js`
4. أضف المعرّف في `src/data/content-slides.json`
5. أضف في `src/data/slides.js`

---

## 7. تفاصيل كل شريحة

### 01 · Cover.jsx — الغلاف
**Layout:** RTL كامل، 3 مناطق أفقية: TopBar | Hero | FooterBar  
**Hero:** نص "سفري" بـ gradient أخضر + "مستقبل النقل البري الجزائري"  
**TopBar:** Logo صغير (يمين) + الجامعة والتخصص (يسار)  
**Footer:** الفريق (5 أشخاص) + المشرفون (2) + التاريخ  
**Particles:** 22 جسيمة + 3 نقاط ذهبية متحركة  
**محتوى JSON:** `heroLine1`, `heroLine2`, `heroSubtitle`, `tags[]`, `teamMembers[]`, `supervisors[]`

### 02 · Problem.jsx — المشكلة والحل
**Layout:** Header + column labels + 5 صفوف flex-1  
**كل صف:** مشكلة (أحمر) | سهم → | حل (أخضر)  
**قاعدة البنية:** `flex items-center` (flat، لا grids معقدة)  
**محتوى JSON:** `pairs[]` كل منها `{num, problem, problemDetail, solution, solutionTag}`  
**⚠️ تحذير:** لا تستخدم `grid-template-columns: 1fr auto 1fr` — يسبب تداخل.

### 03 · Innovation.jsx — الابتكار
**Layout:** Header + عمودان متساويان، كل عمود 5 بطاقات flex-1  
**توزيع:** الفردية (01,03,05,07,09) في العمود الأيسر، الزوجية في الأيمن  
**ألوان:** 5 ألوان دوريّة (mint, blue, cyan, purple, gold)  
**محتوى JSON:** `items[]` كل منها `{num, domain, detail, icon, color}`

### 07 · BusinessModelCanvas.jsx — BMC
**Layout:** CSS Grid بـ gridTemplateAreas — 5 أعمدة × 3 صفوف  
**الخانات التسع:** partners, activities, resources, value, relationships, channels, segments, cost, revenue  
**ميزة Zoom:** عند النقر على أي خانة تظهر Modal مكبّرة بخط واضح  
**إغلاق Modal:** ESC أو النقر خارجها أو زر ✕  
**المحتوى:** `page.cells[]` كل منها `{area, title, subtitle, question, items[], icon, number}`

### 08 · Prototype.jsx
**ميزة Lightbox:** عند النقر على صورة لقطة الشاشة تُكبَّر في Modal  

### 09 · Certificates.jsx
**الصور:** 4 ملفات JPG في `src/assets/certificates/`  
**ميزة Lightbox:** نقر → تكبير مع blur خلفية

---

## 8. نمط تصميم الشرائح (Pattern)

كل شريحة تتبع هذا الهيكل المعياري:

```jsx
function MySlide() {
  return (
    <div className="deck-slide overflow-hidden" dir="rtl">

      {/* 1. Ambient background (radial-gradient خفيف) */}
      <div className="pointer-events-none absolute inset-0" style={{ background: '...' }} />

      {/* 2. المحتوى */}
      <div className="relative z-10 flex h-full flex-col px-10 py-5 xl:px-14 xl:py-6">

        {/* Header */}
        <motion.div {...fadeUp(0)} className="mb-4">
          <span className="eyebrow-chip mb-2 inline-block">رقم · عنوان القسم</span>
          <h1 className="arabic text-xl font-black text-safarii-ivory xl:text-2xl">عنوان الشريحة</h1>
        </motion.div>

        {/* المحتوى الرئيسي — يملأ flex-1 */}
        <div className="flex min-h-0 flex-1 ...">
          {/* ... */}
        </div>

        {/* Footer اختياري */}
        <motion.div {...fadeUp(0.5)} className="mt-3 flex items-center justify-center gap-4">
          {/* ملخص / إحصائية */}
        </motion.div>

      </div>
    </div>
  )
}
```

**دالة الـ animation المعيارية:**
```js
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] },
})
```

---

## 9. اللوغو — معالجة الخلفية البيضاء

```jsx
<div style={{ background: '#78f5bd', isolation: 'isolate' }}>
  <img src={logo} style={{ mixBlendMode: 'multiply' }} />
</div>
```
`mix-blend-mode: multiply` على خلفية خضراء → يُزيل الأبيض تلقائياً دون Photoshop.

---

## 10. إضافة محتوى جديد أو تعديله

### تعديل نص في شريحة موجودة:
```
src/data/content-[SLIDE-ID].json
```
لا حاجة لتعديل الـ JSX — كل المحتوى في JSON.

### تعديل ترتيب الشرائح:
```js
// src/data/slides.js
export const slides = [
  { id: 'cover', ...getSlideMeta('cover'), component: Cover },
  // غيّر الترتيب هنا
]
```

### إضافة صورة:
```
src/assets/[folder]/image.jpg
```
ثم استيرادها في المكوّن:
```js
import myImg from '../assets/folder/image.jpg'
```

---

## 11. قواعد التصميم — لا تكسرها

| ✅ افعل | ❌ لا تفعل |
|---|---|
| استخدم `flex-1` للعناصر لتوزع المساحة | تضع `height` ثابتة على البطاقات |
| `flex items-center` للصفوف الأفقية | `grid-template-columns: 1fr auto 1fr` بدون احتياط |
| `overflow-hidden` على الحاويات الخارجية | تترك `overflow` بدون تحديد |
| `dir="rtl"` على الحاوية الرئيسية | تُغير الاتجاه في منتصف الشجرة |
| `min-h-0` مع flex-1 في الأعمدة | تنسى `min-h-0` فتحدث overflow |
| `font-family: arabic` للعربية | تستخدم Inter للنصوص العربية |
| `text-safarii-ivory` للنص الرئيسي | ألوان مخصصة غير موجودة في Tailwind config |

---

## 12. حالة الشرائح (آخر تحديث: مايو 2025)

| # | الشريحة | الحالة | ملاحظات |
|---|---|---|---|
| 01 | Cover | ✅ مكتملة | RTL، gradient، stagger animations |
| 02 | Problem | ✅ مكتملة | 5 أزواج، flat rows، لا تداخل |
| 03 | Innovation | ✅ مكتملة | 10 عناصر، عمودان متساويان |
| 04 | Market | ⚠️ أساسية | لم تُعاد هيكلتها بعد |
| 05 | ProductionPlan | ⚠️ أساسية | لم تُعاد هيكلتها بعد |
| 06 | Finance | ⚠️ أساسية | لم تُعاد هيكلتها بعد |
| 07 | BMC | ✅ مكتملة | 9 خانات، zoom modal |
| 08 | Prototype | ✅ مكتملة | lightbox، لقطات شاشة |
| 09 | Certificates | ✅ مكتملة | 4 شهادات JPG، lightbox |

---

## 13. أوامر مفيدة

```bash
# تشغيل بيئة التطوير
npm run dev

# فحص الأخطاء
npm run lint

# بناء للإنتاج
npm run build

# معاينة البناء
npm run preview
```

---

## 14. المشاكل الشائعة وحلولها

| المشكلة | السبب | الحل |
|---|---|---|
| عنصر أخير مقطوع | `padding` رأسي كبير + عناصر ذات ارتفاع ثابت | استخدم `flex-1` على الصفوف بدل ارتفاع ثابت |
| تداخل العناصر | `grid-template-columns` مع أعمدة `auto` | استخدم `flex` بدلاً من grid معقد |
| النص العربي يسار | `dir="rtl"` مفقود أو `text-right` مفقود | أضف `dir="rtl"` على الحاوية + `text-right` إن لزم |
| الخلفية البيضاء حول اللوغو | PNG مع خلفية بيضاء | `mix-blend-mode: multiply` + خلفية `#78f5bd` |
| الـ Modal لا تظهر | `z-index` منخفض | أضف `z-50` على `fixed` overlay |
| ESLint errors | imports غير مستخدمة | احذف الـ import أو استخدمه |

---

*آخر تحديث للملف: 23 مايو 2025*
