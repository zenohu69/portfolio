import type { Metadata, Viewport } from "next";
import { editorProfile } from "@/data/portfolio";
import { assetPath } from "@/lib/paths";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${editorProfile.name} — ${editorProfile.title}`,
    template: `%s — ${editorProfile.name}`,
  },
  description: editorProfile.positioningLead,
  keywords: [
    "film editor",
    "video editor",
    "narrative editing",
    "documentary editor",
    "commercial film editor",
    "post-production portfolio",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: `${editorProfile.name} — ${editorProfile.title}`,
    title: `${editorProfile.name} — ${editorProfile.title}`,
    description: editorProfile.positioningLead,
    images: [
      {
        url: assetPath("/images/hero-reel-poster.jpg"),
        width: 1408,
        height: 768,
        alt: "Cinematic still from selected editing works",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${editorProfile.name} — ${editorProfile.title}`,
    description: editorProfile.positioningLead,
    images: [assetPath("/images/hero-reel-poster.jpg")],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400..500&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(w,d,s,u,n,a,b){if(w[n])return;a=w[n]={q:[],t:+new Date,s:[],o:u,track:function(){a.q.push([+new Date].concat([].slice.call(arguments)))},setScope:function(){a.s=[].slice.call(arguments).filter(function(x){return typeof x==="string"});a.q.push([+new Date,"setScope"].concat(a.s))},scope:function(){var c=[].slice.call(arguments);return{track:function(){a.q.push([+new Date].concat([].slice.call(arguments)).concat([{__scope:c}]))}}}};b=d.createElement(s);b.async=1;b.src=u+"/s.js";d.getElementsByTagName(s)[0].parentNode.insertBefore(b,d.getElementsByTagName(s)[0])}(window,document,"script","https://t.whop.tw","whop");
whop.setScope("biz_2fTjnSIVN3THF");
whop.track("page");`,
          }}
        />
      </head>
      <body className="bg-obsidian text-ivory antialiased selection:bg-gold/30 selection:text-ivory">
        <div className="relative flex min-h-dvh flex-col">
          <div
            aria-hidden="true"
            className="cinema-top-glow pointer-events-none fixed inset-x-0 top-0 -z-10 h-[540px]"
          />
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
