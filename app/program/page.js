export default function Program() {
  return (
    <div className="animate-fade-in" style={{ maxWidth: '900px', margin: '0 auto' }}>
      <h1 className="mb-4 text-center" style={{ color: 'var(--primary)' }}>البرنامج العلمي والأجندة</h1>
      
      <div className="glass-panel mb-4">
        <h2 className="mb-3" style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>اليوم الأول: الافتتاح وتحديات الطوارئ</h2>
        <div style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ color: 'var(--secondary)' }}>09:00 ص - 10:30 ص</h3>
          <p><strong>الجلسة الافتتاحية:</strong> الطب في القطاع، صمود مستدام. (د. رئيس المؤتمر & ضيوف شرف)</p>
        </div>
        <div style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ color: 'var(--secondary)' }}>11:00 ص - 01:00 م</h3>
          <p><strong>الجلسة الأولى:</strong> إدارة الأمراض المزمنة تحت الحصار والتصعيد. (متحدثون من داخل غزة وعبر الفيديو)</p>
        </div>
      </div>

      <div className="glass-panel">
        <h2 className="mb-3" style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>المكتبة الرقمية (ملخصات معتمدة)</h2>
        <p style={{ color: 'var(--text-muted)' }}>بعد انتهاء الجلسات التحكيمية وقبول الأبحاث، سيتم إدراج ملخصات الأبحاث المقبولة (Abstracts) هنا للتحميل المباشر للجميع.</p>
        <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
          <em>لا يوجد أبحاث منشورة حالياً، سيتم التحديث قريباً...</em>
        </div>
      </div>
    </div>
  );
}
