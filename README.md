# Portfolio Project - دليل الاستخدام

مشروع Portfolio بسيط جداً باستخدام React و Tailwind CSS، مناسب 100% للمبتدئين.

## 📁 هيكلة المشروع

```
Portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # شريط التنقل
│   │   ├── Hero.jsx          # السكشن الترحيبي
│   │   ├── About.jsx         # نبذة عني
│   │   ├── Skills.jsx        # المهارات
│   │   ├── Projects.jsx      # المشاريع
│   │   ├── ProjectCard.jsx   # بطاقة المشروع الواحد
│   │   ├── Contact.jsx       # نموذج التواصل
│   │   └── Footer.jsx        # الفوتر
│   ├── data/
│   │   ├── projects.js       # بيانات المشاريع
│   │   └── skills.js         # قائمة المهارات
│   ├── App.jsx               # الملف الرئيسي
│   ├── main.jsx              # نقطة البداية
│   └── index.css             # ملف الأنماط
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🚀 خطوات التشغيل

### 1. تثبيت الحزم (Dependencies)

في Terminal، اذهب إلى مجلد المشروع واكتب:

```bash
npm install
```

### 2. تشغيل المشروع

بعد اكتمال التثبيت، اكتب:

```bash
npm run dev
```

سيعمل المشروع على: `http://localhost:5173`

## ✏️ كيفية التعديل على المشروع

### 1. تغيير الاسم والمعلومات الشخصية

افتح ملف `src/components/Hero.jsx`:

```jsx
// غير "Mohammed Ahmed" إلى اسمك
<h1 className="text-5xl font-bold mb-4">اسمك هنا</h1>

// غير الوصف
<p className="text-2xl mb-8">وصفك هنا</p>

// ضع رابط السيرة الذاتية بدلاً من #
<a href="رابط_السيرة_الذاتية.pdf" ...>
```

### 2. إضافة مشروع جديد

افتح ملف `src/data/projects.js`:

```javascript
const projects = [
  // أضف مشروع جديد هنا
  {
    id: 4,  // رقم المشروع (تأكد أنه فريد)
    title: "اسم المشروع",
    description: "وصف المشروع",
    github: "https://github.com/username/project-name"
  },
  // المشاريع الموجودة...
];
```

### 3. إضافة مهارة جديدة

افتح ملف `src/data/skills.js`:

```javascript
const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "المهارة الجديدة هنا"  // أضف مهارة جديدة
];
```

### 4. تغيير النص في قسم About

افتح ملف `src/components/About.jsx` وعدّل النص داخل `<p>`:

```jsx
<p className="text-lg text-gray-700 leading-relaxed text-center">
  اكتب نبذة عنك هنا...
</p>
```

## 🎨 شرح الألوان المستخدمة

- **الأزرق والبنفسجي**: الخلفية المتدرجة في Hero (`from-blue-500 to-purple-600`)
- **رمادي داكن**: شريط التنقل (`bg-gray-800`)
- **أبيض ورمادي فاتح**: خلفيات الأقسام

## 📱 التصميم المتجاوب (Responsive)

المشروع يستخدم Tailwind CSS وبالتالي يعمل تلقائياً على جميع الأجهزة:
- `md:` - للشاشات المتوسطة (Tablets)
- `lg:` - للشاشات الكبيرة (Desktop)

## 🧩 شرح المكونات (Components)

### Navbar
شريط التنقل الثابت في الأعلى، يحتوي على روابط للأقسام.

### Hero
السكشن الترحيبي بخلفية ملونة، يعرض الاسم والوصف وزر تحميل السيرة الذاتية.

### About
قسم بسيط لعرض نبذة عنك.

### Skills
يعرض قائمة المهارات من ملف `data/skills.js` في شكل بطاقات.

### Projects
يعرض المشاريع من ملف `data/projects.js` باستخدام `ProjectCard`.

### ProjectCard
بطاقة لعرض مشروع واحد (اسم + وصف + رابط GitHub).

### Contact
نموذج بسيط للتواصل، يعرض `alert` عند الضغط على Send.

### Footer
الفوتر البسيط في نهاية الصفحة.

## 🛠️ بناء المشروع للإنتاج (Production)

عندما تريد نشر المشروع:

```bash
npm run build
```

سيتم إنشاء مجلد `dist` يحتوي على الملفات المحسّنة.

## ❓ استكشاف الأخطاء

### الموقع لا يعمل
- تأكد من تشغيل `npm install` أولاً
- تأكد من أن المنفذ 5173 غير مستخدم

### الألوان لا تظهر
- تأكد من وجود ملف `tailwind.config.js`
- تأكد من استيراد Tailwind في `index.css`

### البيانات لا تظهر
- تأكد من صحة المسارات في `import`
- تحقق من وجود `export default` في ملفات البيانات

## 📚 موارد للتعلم

- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Vite Documentation](https://vitejs.dev/)

---

Good luck! 🎉
