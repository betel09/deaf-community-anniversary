import type { Metadata } from "next";
import { LanguageProvider } from "./LanguageContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Debre Berhan Kedst Selase | Leyu Felagot Invitation",
  description:
    "የደብረ ብርሃን ቅድስት ሥላሴ አምደ ብርሃን ሰንበት ትምህርት ቤት ልዩ ፈላጎት ግብዣ።",
  icons: {
    icon: "/church-logo.webp",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="am" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
  <LanguageProvider>
    {children}
  </LanguageProvider>
</body>
    </html>
  );
}
