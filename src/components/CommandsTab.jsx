const commands = [
  { cmd: "ls", note: "يعرض أسماء الملفات والمجلدات الموجودة في المكان الحالي." },
  { cmd: "ls src src/* | head -40", note: "يعرض محتوى مجلد src وما بداخل مجلداته، ويكتفي بأول 40 سطرًا. استخدمناه لنعرف أين ملف الوكلاء." },
  { cmd: "head -30 src/data/agents.js", note: "يعرض أول 30 سطرًا من ملف الوكلاء لنرى شكل الوكيل الواحد." },
  { cmd: "head -50 src/App.jsx", note: "يعرض أول 50 سطرًا من الملف الذي يبني الصفحة الرئيسية." },
  { cmd: "tail -n +51 src/App.jsx", note: "يعرض باقي الملف بعد السطر 50 لنعرف أين نضيف التبويب." },
  { cmd: "cp src/data/agents.js ~/agents.js.bak", note: "ينسخ ملف الوكلاء نسخة احتياطية خارج المشروع قبل أي تعديل." },
  { cmd: "sed -i '$d' src/data/agents.js", note: "يحذف آخر سطر من الملف، وهو السطر الذي يغلق القائمة." },
  { cmd: "cat >> src/data/agents.js", note: "يضيف الوكلاء الجدد (Lovable وBolt وn8n وRunway) في آخر الملف، ثم يعيد إغلاق القائمة." },
  { cmd: "tail -3 src/data/agents.js | cut -c1-60", note: "يعرض آخر 3 أسطر مقصوصة للتأكد أن الإضافة تمت وأن القائمة مغلقة." },
];

export default function CommandsTab() {
  return (
    <section aria-label="الأوامر" className="mt-6 space-y-4">
      {commands.map((c) => (
        <div key={c.cmd} className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
          <code dir="ltr" className="block overflow-x-auto rounded-lg bg-slate-100 p-3 text-sm dark:bg-slate-800">{c.cmd}</code>
          <p className="mt-2 text-sm">{c.note}</p>
        </div>
      ))}
    </section>
  );
}
