import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { company } from "@/config/company";
import { routing } from "@/i18n/routing";

export const alt = company.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), "public", company.logo.full.src));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, #06152d, #062b68 55%, #0066ff)" }}>
        <div style={{ display: "flex", background: "#fff", borderRadius: 32, padding: "36px 56px" }}>
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <img src={`data:image/png;base64,${logo.toString("base64")}`} width={680} height={340} />
        </div>
        <div style={{ display: "flex", marginTop: 40, color: "#fff", fontSize: 34 }}>{company.tagline}</div>
      </div>
    ),
    size,
  );
}
