import type {Metadata} from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: '我的世界语文图鉴 - 小学三年级人教版语文科普海报',
  description: '融合《我的世界》（Minecraft）风格的趣味科普与语文探索图鉴，包含ABB/AABB词语矿场、修辞森林、标点溶洞、阅读遗迹及四大模式挑战答题，配备音效与像素烟花！',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="zh-CN" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body suppressHydrationWarning className="font-sans antialiased text-gray-100 bg-[#121214] selection:bg-[#5c8e32] selection:text-white">
        {children}
      </body>
    </html>
  );
}

