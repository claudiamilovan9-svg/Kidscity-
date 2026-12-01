import LocalText from "@/components/local-text";
import SiteAnalytics from "@/components/site-analytics";
import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";
import GlobalNavigation from "@/components/global-navigation";

export const viewport: Viewport = { themeColor: "#7257d8" };
export const metadata: Metadata = {
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "KidsCity", statusBarStyle: "default" },
  icons: { icon: "/pwa-icon/192", apple: "/pwa-icon/192" },
  title: "KidsCity – Descoperă activități pentru copilul tău",
  description: "Grădinițe, sport, artă, cursuri și experiențe pentru copii în Timișoara și împrejurimi."
};


export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ro">
      <body>
        <style>{`
          .kc-global-header {position:sticky;top:0;z-index:100;background:#fff;border-bottom:1px solid #eee9ff;}
          .kc-global-header .site-header {height:auto;min-height:64px;gap:12px;flex-wrap:wrap;padding-top:10px;padding-bottom:10px;}
          .kc-global-header .header-actions {margin-left:auto;gap:10px;}
          .kc-global-links {display:flex;flex-wrap:wrap;justify-content:center;gap:6px;max-width:1200px;margin:auto;padding:0 12px 8px;}
          .kc-global-links a {padding:8px 10px;border-radius:12px;background:#f5f2ff;color:#5843a8;font-size:12px;font-weight:800;}
          .kc-global-links a[aria-current] {background:#5940b5;color:#fff;box-shadow:inset 0 0 0 1px #49329d;}
          .kc-global-links a:focus-visible {outline:2px solid #7257d8;}
          main > header.site-header, main > nav.mobile-nav {display:none;}
          html {scroll-padding-top:170px;color-scheme:light;} select, select option, select optgroup {color-scheme:light;color:#253047 !important;background-color:#fff !important;} select:disabled {opacity:.6;}
          .kc-bottom-nav,.kc-more-menu{display:none;}
          @media(max-width:800px){body{padding-bottom:calc(72px + env(safe-area-inset-bottom,0px));}.kc-bottom-nav{position:fixed;bottom:0;left:0;right:0;z-index:110;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));background:white;border-top:1px solid #eee9ff;padding:6px 3px calc(6px + env(safe-area-inset-bottom,0px));}.kc-bottom-nav a,.kc-bottom-nav button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:48px;font:inherit;font-size:10px;font-weight:700;color:#69758a;background:none;border:0;text-decoration:none;}.kc-bottom-nav a[aria-current],.kc-bottom-nav button[aria-expanded=true]{color:#5940b5;}.kc-more-menu{display:grid;position:fixed;bottom:calc(68px + env(safe-area-inset-bottom,0px));left:8px;right:8px;max-height:55vh;overflow:auto;z-index:109;background:white;border:1px solid #eee9ff;border-radius:16px;padding:12px;box-shadow:0 8px 32px #25304722;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;}.kc-more-menu a{padding:10px;background:#f5f2ff;border-radius:10px;color:#5843a8;font-size:13px;font-weight:700;}.kc-global-header .kc-global-links{display:grid;}#busola-title{scroll-margin-top:160px;}}
          @media(max-width:800px){.kc-global-links {display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;}.kc-global-links a{display:flex;align-items:center;justify-content:center;text-align:center;font-size:10px;padding:7px 2px;min-height:44px;overflow-wrap:anywhere;}.kc-global-header .site-header{padding-left:12px;padding-right:12px;}}
        `}</style>
        <div className="kc-global-header">
          <header className="site-header">
            <Link className="brand" href="/"><span className="brand-mark">K</span><span>kids<span className="brand-city">city</span><small>CREȘTEM ÎMPREUNĂ</small></span></Link>
            <div className="header-actions"><Link className="login-link" href="/autentificare"><LocalText>Intră în cont</LocalText></Link><Link className="button button-small" href="/inscriere"><LocalText>Creează cont</LocalText></Link></div>
          </header>
          <GlobalNavigation />
        </div>
        {children}
        <footer aria-label="Informații juridice" style={{borderTop:'1px solid #eee9ff',padding:'24px 16px',display:'flex',flexWrap:'wrap',justifyContent:'center',gap:'16px',fontSize:'13px',color:'#5843a8'}}><Link href="/confidentialitate">Confidențialitate (în pregătire)</Link><Link href="/termeni-si-conditii">Termeni și condiții</Link><Link href="/cookies">Cookies</Link><a href="mailto:contact@kidscityapp.ro">Contact</a></footer>
        <SiteAnalytics />
      </body>
    </html>
  );
}
