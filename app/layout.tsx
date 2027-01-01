import HeaderAccount from "@/components/header-account";
import SiteAnalytics from "@/components/site-analytics";
import type { Metadata, Viewport } from "next";
import { SITE_ORIGIN } from "@/lib/seo";
import Link from "next/link";
import "./globals.css";
import GlobalNavigation from "@/components/global-navigation";
import Kiki from "@/components/kiki-assistant";

export const viewport: Viewport = { themeColor: "#7257d8" };
export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "KidsCity", statusBarStyle: "default" },
  icons: { icon: "/pwa-icon/192", apple: "/pwa-icon/192" },
  title: "KidsCity – Descoperă activități pentru copilul tău",
  description: "Grădinițe, sport, artă, cursuri și experiențe pentru copii în Timișoara și împrejurimi."
};


export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ro">
      <body id="kc-top">
        <a className="kc-skip" href="#kc-content">Sari la conținut</a>
        <style>{`
          .kc-global-header {position:sticky;top:0;z-index:100;background:#fff;border-bottom:1px solid #eee9ff;}
          .kc-global-header .site-header {height:auto;min-height:64px;gap:12px;flex-wrap:wrap;padding-top:10px;padding-bottom:10px;}
          .kc-global-header .kc-lang-top{margin-left:auto;min-width:0;flex:0 1 auto}
          .kc-global-header .header-actions {margin-left:0;gap:10px;}
          .kc-global-links {display:flex;flex-wrap:wrap;justify-content:center;gap:6px;max-width:1200px;margin:auto;padding:0 12px 8px;}
          .kc-global-links a {padding:8px 10px;border-radius:12px;background:#f5f2ff;color:#5843a8;font-size:12px;font-weight:800;}
          .kc-global-links a[aria-current] {background:#5940b5;color:#fff;box-shadow:inset 0 0 0 1px #49329d;}
          .kc-global-links a:focus-visible {outline:2px solid #7257d8;}
          main > header.site-header, main > nav.mobile-nav {display:none;}
          html {scroll-padding-top:116px;color-scheme:light;} select, select option, select optgroup {color-scheme:light;color:#253047 !important;background-color:#fff !important;} select:disabled {opacity:.6;}
          .kc-bottom-nav{display:none;}
          @media(max-width:800px){body{padding-bottom:calc(72px + env(safe-area-inset-bottom,0px));}.kc-bottom-nav{position:fixed;bottom:0;left:0;right:0;z-index:110;display:grid;grid-template-columns:1fr 1fr 1.65fr 1fr 1fr 1fr;background:white;border-top:1px solid #eee9ff;padding:6px 3px calc(6px + env(safe-area-inset-bottom,0px));}.kc-bottom-nav a,.kc-bottom-nav button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:48px;font:inherit;font-size:10px;font-weight:700;color:#514968;background:none;border:0;text-decoration:none;}.kc-bottom-nav a[aria-current],.kc-bottom-nav button:focus-visible{color:#5940b5;}.kc-global-header .kc-global-links{display:grid;}#busola-title{scroll-margin-top:160px;}}
          @media(max-width:800px){.kc-global-links {display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;}.kc-global-links a{display:flex;align-items:center;justify-content:center;text-align:center;font-size:10px;padding:7px 2px;min-height:44px;overflow-wrap:anywhere;}.kc-global-header .site-header{padding-left:12px;padding-right:12px;}}
.kc-sheet{box-sizing:border-box;border:0;border-radius:22px 22px 0 0;padding:0 14px calc(18px + env(safe-area-inset-bottom,0px));margin:auto auto 0;width:min(100%,800px);max-width:100%;max-height:85vh;max-height:85dvh;overflow:auto;overscroll-behavior:contain;color:#342555;background:white}
.kc-sheet::backdrop{background:#21163470}
html:has(.kc-sheet[open]){overflow:hidden}
.kc-sheet-head{position:sticky;top:0;background:white;display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid #eee9ff}
.kc-sheet-head button{width:44px;height:44px;border:0;border-radius:50%;background:#f5f2ff;color:#503198;font-size:26px}
.kc-sheet h3{margin:18px 0 8px;font-size:16px}
.kc-sheet-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
.kc-sheet-grid a{display:flex;align-items:center;gap:6px;min-height:48px;padding:8px;background:#f5f2ff;border-radius:12px;color:#513993;font-size:13px;font-weight:700;overflow-wrap:anywhere;text-decoration:none}
.kc-sheet-grid a[aria-current]{background:#5940b5;color:white}
.kc-sheet select{min-height:44px;font-size:16px!important}
@media(max-width:800px){
 html{scroll-padding-top:62px;scroll-padding-bottom:84px}
 .kc-global-header{display:contents}
 .kc-global-header .site-header{min-height:54px;padding:5px 10px;gap:6px;background:white}
 .kc-global-header .brand{gap:6px;font-size:19px}
 .kc-global-header .brand small,.kc-lang-top{display:none}
 .kc-global-header .brand-mark{width:32px;height:32px;font-size:19px}
 .kc-global-header .header-actions{gap:6px;flex:1;justify-content:flex-end}
 .kc-global-header .login-link{min-width:0;max-width:30vw!important;display:block;font-size:12px;padding:10px 0}
 .kc-global-header .button-small{padding:9px 10px;font-size:12px;min-height:40px}
 .kc-global-header .kc-global-links{position:sticky;top:0;z-index:100;background:white;padding:5px 6px;border-bottom:1px solid #eee9ff;width:100%}
 .kc-global-header .kc-global-links a{font-size:clamp(10px,2.85vw,13px);padding:4px 1px;line-height:1.16}
 .kc-bottom-nav a,.kc-bottom-nav button{min-width:0;overflow-wrap:anywhere;padding:0;line-height:1.15}
 #busola-title{scroll-margin-top:8px}
}
@media(max-width:360px){.kc-global-header .brand-mark{display:none}.kc-global-header .login-link{font-size:11px}}
        `}</style>
        <div className="kc-global-header" >
          <GlobalNavigation brand={<Link className="brand" href="/"><span className="brand-mark">K</span><span>kids<span className="brand-city">city</span><small>CREȘTEM ÎMPREUNĂ</small></span></Link>} account={<HeaderAccount />} />
        </div>
        <div id="kc-content" tabIndex={-1} />
        {children}
        <footer className="kc-footer" aria-label="Informații și contact" style={{borderTop:'1px solid #eee9ff',padding:'24px 16px',display:'flex',flexWrap:'wrap',justifyContent:'center',gap:'16px',fontSize:'13px',color:'#5843a8'}}><Link href="/despre-noi">Despre KidsCity</Link><Link href="/pentru-furnizori">Pentru organizatori</Link><Link href="/confidentialitate">Confidențialitate (informare provizorie)</Link><Link href="/termeni-si-conditii">Termeni și condiții</Link><Link href="/cookies">Cookies</Link><a href="mailto:contact@kidscityapp.ro">Contact</a><a href="#kc-top">↑ Sus</a></footer>
        <Kiki />
        <SiteAnalytics />
      </body>
    </html>
  );
}
