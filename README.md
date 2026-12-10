# ILYES – SERVICE AUTO

موقع تعريفي لورشة **ILYES – SERVICE AUTO** — توازي العجلات، صيانة التعليق، موازنة العجلات، الإطارات، الفرامل والكردان.
المؤسس: **إلياس بوداقي بن عمر** — برج الكيفان، الجزائر العاصمة.

- الموقع الحي: https://djabercoder-creator.github.io/ilyas-service-auto/
- الهاتف: `+213 652 53 89 80`
- تأسست المؤسسة سنة 2024 — خبرة شخصية منذ 2018.

## البنية

```
index.html                 هيكل الصفحة (نصوص افتراضية للزحف والوصول السريع)
assets/css/styles.css      التصميم (داكن + أصفر ورشة + أحمر، RTL، mobile-first)
assets/js/config.js        كل المحتوى القابل للتعديل
assets/js/app.js           منطق الصفحة (يعتمد على config.js)
assets/img/                الشعار، صور الخدمات، صورة قطع الغيار، صورة المشاركة، الأيقونة
```

## الخدمات والصور

| الخدمة | الصورة |
| --- | --- |
| التعليق والتوازي (Kit suspension & Parallélisme) | `service-suspension.jpg` |
| موازنة العجلات (Équilibrage) | `service-equilibrage.jpg` |
| تركيب وتثبيت الإطارات (Montage des pneus) | `service-pneus.jpg` |
| أقمشة الفرامل (Plaquettes de frein) | `service-freins.jpg` |
| إصلاح الكردان (Réparation Cardan) | `service-cardan.jpg` |
| خدمات سريعة (Service rapide) | `service-rapide.jpg` |

صورة قسم «قطع نتعامل معها» تُضبط من `partsImage` في `config.js` (حاليًا `og.jpg`)، والشعار المستعمل أعلى الصفحة هو `brand.logo` (`logo.jpg`).

## تعديل المحتوى

كل النصوص والبيانات في `assets/js/config.js`:

| المفتاح | الوظيفة |
| --- | --- |
| `meta` | عنوان الصفحة ووصفها |
| `brand` | الاسم، المؤسس، الشعار النصي، الوصف، سنة التأسيس، الخبرة، المنطقة، الشعار |
| `contact` | الهاتف، العنوان، رابط Google Maps |
| `stats` | الأرقام الثلاثة أعلى الصفحة |
| `about` | نص «من نحن» والنقاط |
| `services` | بطاقات الخدمات (صورة، بديل الصورة، الاسم الفرنسي، العنوان، الوصف) |
| `partsImage` | صورة قسم القطع الميكانيكية |
| `parts` | القطع التي تتعامل معها الورشة |
| `values` | «ما يميزنا» |
| `labels` | كل العناوين والأزرار الثابتة |

> عند تعديل `styles.css` أو `app.js` أو `config.js` غيّر رقم النسخة في نهاية الروابط داخل `index.html` (`?v=...`) لضمان ظهور التحديث فورًا دون انتظار التخزين المؤقت.

## المعاينة محليًا

```powershell
python -m http.server 4175
# ثم افتح http://127.0.0.1:4175
```

## النشر

GitHub Pages من الفرع `main` (المجلد الجذري). بعد كل `git push` تُعاد البناءة تلقائيًا خلال ~30–40 ثانية.

## التصميم

- خط Cairo، اتجاه RTL، تصميم mobile-first.
- لوحة ألوان: فحمي `#15171b`، أصفر `#f5c400`، أحمر `#b80000`، عاجي `#f5f2ec`.
- احترام `prefers-reduced-motion`، رابط تجاوز للمحتوى، تسميات وصول واضحة.
