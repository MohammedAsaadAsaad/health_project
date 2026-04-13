import Link from 'next/link';
import { PlayCircle, Calendar, Users, FileText } from 'lucide-react';

export default function Home() {
  return (
    <div className="animate-fade-in">
      <section className="text-center mb-4" style={{ padding: '4rem 1rem' }}>
        <h1 className="mb-2" style={{ fontSize: '3rem', fontWeight: '700', background: 'linear-gradient(to right, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          المؤتمر العلمي الأول لطب الباطنة
        </h1>
        <h2 className="mb-3" style={{ fontSize: '2rem', color: 'var(--text-muted)' }}>
          "صمود واستدامة"
        </h2>
        <p className="mb-4" style={{ fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto 2rem auto', lineHeight: '1.6' }}>
          العلم لا يتوقف.. من قلب المعاناة نتبادل الخبرات لنبني مستقبلاً صحياً أفضل. مجمع ناصر الطبي - خانيونس، غزة.
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/program" className="btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.2rem' }}>
            <Calendar size={24} /> استعرض البرنامج
          </Link>
          <Link href="/live" className="btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderColor: 'var(--danger)', color: 'var(--danger)' }}>
            <PlayCircle size={24} /> البث المباشر
          </Link>
        </div>
      </section>

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '4rem' }}>
        <div className="glass-panel text-center">
          <Users size={48} color="var(--primary)" style={{ margin: '0 auto 1rem auto' }} />
          <h3 className="mb-2">حضور محلي وعالمي</h3>
          <p style={{ color: 'var(--text-muted)' }}>نجمع الخبراء والأطباء في منصة واحدة لتبادل المعرفة والخبرات بشكل هجين (حضوري وإلكتروني).</p>
        </div>
        <div className="glass-panel text-center">
          <FileText size={48} color="var(--secondary)" style={{ margin: '0 auto 1rem auto' }} />
          <h3 className="mb-2">تقديم الأبحاث</h3>
          <p style={{ color: 'var(--text-muted)' }}>نفتح المجال للباحثين لتقديم أوراقهم العلمية والمساهمة في إثراء المحتوى الطبي الفلسطيني.</p>
        </div>
        <div className="glass-panel text-center">
          <PlayCircle size={48} color="var(--danger)" style={{ margin: '0 auto 1rem auto' }} />
          <h3 className="mb-2">نقاشات تفاعلية</h3>
          <p style={{ color: 'var(--text-muted)' }}>جلسات حوارية وقصص من قلب الحدث في قسم Lif لتوثيق التجربة الطبية الحقيقية.</p>
        </div>
      </section>
    </div>
  );
}
