import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata = {
  title: "实时地震海啸预警系统",
  description: "提供全球实时地震及海啸预警信息监测",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-50 text-slate-900 min-h-screen flex flex-col`}
      >
        <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center animate-pulse">
                <span className="text-white font-bold text-xl">EQ</span>
              </div>
              <h1 className="text-xl font-bold tracking-tight">实时地震海啸监测</h1>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
              <a href="#" className="hover:text-red-500 transition-colors">实时地图</a>
              <a href="#" className="hover:text-red-500 transition-colors">历史查询</a>
              <a href="#" className="hover:text-red-500 transition-colors">减灾知识</a>
            </nav>
          </div>
        </header>
        <main className="flex-1">
          {children}
        </main>
        <footer className="border-t bg-white py-6">
          <div className="container mx-auto px-4 text-center text-sm text-slate-500">
            © 2024 实时地震海啸预警系统. 数据来源：USGS / JMA / GEOFON
          </div>
        </footer>
      </body>
    </html>
  );
}
