import { ImageResponse } from "next/og";
import { isLocale } from "@/i18n/config";
import { getSiteDictionary } from "@/i18n/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "ANTEBIC — Technology & Business Systems";

export default async function OgImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const d = getSiteDictionary(isLocale(locale) ? locale : "es");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#080D20", padding: 80, position: "relative", fontFamily: "sans-serif" }}>
        <div style={{ position: "absolute", right: -120, top: -160, width: 640, height: 640, borderRadius: 640, background: "radial-gradient(circle, rgba(121,91,255,0.45), rgba(8,13,32,0) 70%)", display: "flex" }} />
        <div style={{ position: "absolute", right: 120, bottom: -220, width: 520, height: 520, borderRadius: 520, background: "radial-gradient(circle, rgba(35,201,178,0.3), rgba(8,13,32,0) 70%)", display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <svg width="72" height="72" viewBox="0 0 64 64">
              <path d="M4 58 L26.5 6 H37.5 L15 58 Z" fill="#795BFF" />
              <path d="M41.2 15.5 L60 58 H49 L35.8 27.6 Z" fill="#23C9B2" />
              <path d="M20.6 40 H43.4 L41 45.6 H18.2 Z" fill="#9A82FF" />
            </svg>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ color: "#F4F5FA", fontSize: 40, fontWeight: 800, letterSpacing: 8 }}>ANTEBIC</span>
              <span style={{ color: "#8E97B5", fontSize: 16, letterSpacing: 5 }}>TECHNOLOGY &amp; BUSINESS SYSTEMS</span>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ color: "#F4F5FA", fontSize: 84, fontWeight: 800, letterSpacing: -3, lineHeight: 1.05 }}>Your business.</span>
            <span style={{ color: "#9A82FF", fontSize: 84, fontWeight: 800, letterSpacing: -3, lineHeight: 1.05 }}>Better connected.</span>
            <span style={{ color: "#B4BBD3", fontSize: 28, marginTop: 28, maxWidth: 900 }}>{d.home.hero.subtitle}</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
