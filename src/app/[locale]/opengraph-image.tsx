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
            <svg width="84" height="84" viewBox="0 0 100 100">
              <path d="M53 10 H59.5 Q62.6 10 63.8 12.9 L91.4 87.6 Q92.6 92 88.4 92 H79.5 Q76.8 92 75.8 89.4 L50.5 22 Z" fill="#5636D8" />
              <path d="M9 92 L41.6 12.9 Q42.9 10 46.1 10 H59.5 L25.5 92 Z" fill="#9670FF" />
              <path d="M6 92 C 13 77.5, 32 66.5, 58 63.6 C 69 62.4, 79 62.6, 88.5 63.8 C 73 65.4, 61 69.5, 52.5 76.5 C 46 82, 42.5 88, 37 92 Z" fill="#22DCCB" />
            </svg>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ color: "#F4F5FA", fontSize: 46, fontWeight: 800, letterSpacing: 1 }}>ANTEBIC</span>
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
