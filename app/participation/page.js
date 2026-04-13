"use client";
import { useState } from 'react';

export default function Participation() {
  const [formData, setFormData] = useState({ title: '', authorName: '', email: '', file: null });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.file) {
      setStatus('الرجاء اختيار ملف PDF');
      return;
    }

    setLoading(true);
    setStatus('جاري رفع البحث...');
    
    // Use FormData for file upload
    const data = new FormData();
    data.append('title', formData.title);
    data.append('authorName', formData.authorName);
    data.append('email', formData.email);
    data.append('file', formData.file);

    try {
      const res = await fetch('/api/abstracts', {
        method: 'POST',
        body: data // let browser set Content-Type to multipart/form-data
      });
      const resData = await res.json();
      if (res.ok) {
        setStatus('تم استلام البحث بنجاح (سيصلك إشعار بالبريد قريباً).');
        setFormData({ title: '', authorName: '', email: '', file: null });
        // Reset file input
        document.getElementById('file-input').value = "";
      } else {
        setStatus(`خطأ: ${resData.error}`);
      }
    } catch (err) {
      setStatus('حدث خطأ أثناء الرفع.');
    }
    setLoading(false);
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '700px', margin: '0 auto' }}>
      <div className="glass-panel text-center mb-4">
        <h1 className="mb-2" style={{ color: 'var(--secondary)' }}>المشاركة والأبحاث</h1>
        <p style={{ color: 'var(--text-muted)' }}>ندعو الأطباء والباحثين لتقديم أوراقهم العلمية (Abstracts) ليتم تقييمها بواسطة اللجنة العلمية وعرضها خلال المؤتمر.</p>
      </div>

      <div className="glass-panel mb-4">
        <h2 className="mb-3">معايير التقييم</h2>
        <ul style={{ listStylePosition: 'inside', color: 'var(--text-muted)', lineHeight: '2', marginBottom: '1.5rem' }}>
          <li>أن يقدم البحث حلاً أو دراسة واقعية لتحديات العمل الطبي في وقت الأزمات.</li>
          <li>أن يعتمد أسلوباً علمياً رصيناً وفق المعايير العالمية المعتمدة.</li>
          <li>أن تكون ورقة العمل أو العرض بصيغة PDF فقط.</li>
        </ul>
      </div>

      <form className="glass-panel" onSubmit={handleSubmit}>
        <h2 className="mb-3">نموذج تقديم البحث (Abstract Submission)</h2>
        <div className="form-group">
          <label className="form-label">عنوان البحث</label>
          <input type="text" className="form-input" required value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} />
        </div>
        <div className="form-group">
          <label className="form-label">اسم الباحث (الرئيسي)</label>
          <input type="text" className="form-input" required value={formData.authorName} onChange={(e) => setFormData({...formData, authorName: e.target.value})} />
        </div>
        <div className="form-group">
          <label className="form-label">البريد الإلكتروني للباحث</label>
          <input type="email" className="form-input" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
        </div>
        <div className="form-group">
          <label className="form-label">ملف البحث (PDF)</label>
          <input id="file-input" type="file" accept="application/pdf" className="form-input" required onChange={(e) => setFormData({...formData, file: e.target.files[0]})} />
        </div>
        <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={loading}>
          {loading ? 'جاري الإرسال...' : 'إرسال البحث'}
        </button>
        {status && <p className="text-center mt-4" style={{ color: status.includes('نجاح') ? 'var(--success)' : 'var(--danger)' }}>{status}</p>}
      </form>
    </div>
  );
}
