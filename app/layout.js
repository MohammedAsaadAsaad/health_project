import { Tajawal } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const tajawal = Tajawal({ 
  subsets: ["arabic"],
  weight: ["300", "400", "500", "700"]
});

export const metadata = {
  title: "صمود واستدامة | منصة المؤتمر العلمي لطب الباطنة",
  description: "المؤتمر العلمي الأول لطب الباطنة - مجمع ناصر الطبي، غزة. صمود واستدامة.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={tajawal.className}>
        <Navbar />
        <main className="main-content">
          {children}
        </main>
        <footer className="footer">
          <p>© 2026 المؤتمر العلمي الأول لطب الباطنة - مجمع ناصر الطبي، غزة. جميع الحقوق محفوظة.</p>
        </footer>
      </body>
    </html>
  );
}
