import fs from "node:fs/promises";
import satori, { type SatoriOptions } from "satori";
import { Resvg } from "@resvg/resvg-js";
import type { BlogPost } from "./posts";
import { SITE } from "@config";
import { t } from "@i18n/utils";

const fontRegular = await fs.readFile(`${process.cwd()}/public/ibm-plex-mono.regular.ttf`);
const fontBold = await fs.readFile(`${process.cwd()}/public/ibm-plex-mono.bold.ttf`);

const options: SatoriOptions = {
  width: 1200,
  height: 630,
  embedFont: true,
  fonts: [
    {
      name: "IBM Plex Mono",
      data: fontRegular,
      weight: 400,
      style: "normal",
    },
    {
      name: "IBM Plex Mono",
      data: fontBold,
      weight: 600,
      style: "normal",
    },
  ],
};

function svgToPng(svg: string): Uint8Array {
  const resvg = new Resvg(svg);
  return resvg.render().asPng();
}

function getAsciiTitle(post: BlogPost): string {
  const raw = post.data.title;
  if (/[\u4e00-\u9fa5]/.test(raw)) {
    const cleaned = post.data.permalink.replace(/[-_]/g, " ");
    return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
  }
  return raw;
}

export async function generateOgImageForPost(post: BlogPost): Promise<Uint8Array> {
  const title = getAsciiTitle(post);
  const svg = await satori(
    <div
      style={{
        width: 1200,
        height: 630,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#09090b",
        color: "#f4f4f5",
        fontFamily: "IBM Plex Mono",
      }}
    >
      <div
        style={{
          width: 1056,
          height: 510,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 9999,
              background: "#3b82f6",
            }}
          />
          <span style={{ fontSize: 26, color: "#a1a1aa", fontWeight: 600 }}>{t("en", "websiteTitle")}</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: 1056,
            maxHeight: 330,
            overflow: "hidden",
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: title.length > 52 ? 44 : 54,
              fontWeight: 600,
              lineHeight: 1.28,
              color: "#ffffff",
            }}
          >
            {title}
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: 1056,
            borderTop: "2px solid #27272a",
            paddingTop: 22,
            fontSize: 24,
            color: "#a1a1aa",
          }}
        >
          <span>by {post.data.author}</span>
          <span style={{ color: "#60a5fa" }}>{new URL(SITE.website).host}</span>
        </div>
      </div>
    </div>,
    options
  );
  return svgToPng(svg);
}

export async function generateOgImageForSite(): Promise<Uint8Array> {
  const svg = await satori(
    <div
      style={{
        width: 1200,
        height: 630,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#09090b",
        color: "#f4f4f5",
        fontFamily: "IBM Plex Mono",
      }}
    >
      <div
        style={{
          width: 1056,
          height: 510,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 9999,
              background: "#3b82f6",
            }}
          />
          <span style={{ fontSize: 26, color: "#60a5fa" }}>{new URL(SITE.website).host}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <p style={{ margin: 0, fontSize: 68, fontWeight: 600, color: "#ffffff" }}>{t("en", "websiteTitle")}</p>
          <p style={{ margin: 0, fontSize: 28, color: "#a1a1aa" }}>{t("en", "websiteDescription")}</p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            width: 1056,
            borderTop: "2px solid #27272a",
            paddingTop: 22,
            fontSize: 24,
            color: "#71717a",
          }}
        >
          <span>Full-Stack & Front-End Engineering</span>
          <span>{SITE.author}</span>
        </div>
      </div>
    </div>,
    options
  );
  return svgToPng(svg);
}
