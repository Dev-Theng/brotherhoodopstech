// Regenerates the placeholder artwork for the sample portfolio projects.
import { writeFileSync } from "node:fs";

const art = {
  "retail-pos": ["#062B68", "#0066FF"],
  "restaurant-ordering": ["#0A3D91", "#00BFFF"],
  "online-store": ["#06152D", "#0066FF"],
  "warehouse-portal": ["#062B68", "#0A84C8"],
  "school-admin": ["#0B2F6F", "#2F7DFF"],
  "field-service": ["#06152D", "#0891B2"],
};

for (const [name, [a, b]] of Object.entries(art)) {
  const mobile = name === "restaurant-ordering" || name === "field-service";
  const bars = [52, 84, 66, 108, 92, 132, 118];
  const screen = mobile
    ? [250, 420].map((x, i) => `<g transform="translate(${x},${i ? 70 : 44})"><rect width="140" height="290" rx="24" fill="#fff" fill-opacity=".96"/><rect x="50" y="12" width="40" height="6" rx="3" fill="#CBD5E1"/><rect x="14" y="34" width="112" height="62" rx="12" fill="${b}"/>${[0, 1, 2, 3].map((r) => `<rect x="14" y="${110 + r * 42}" width="30" height="30" rx="8" fill="${b}" fill-opacity=".18"/><rect x="54" y="${114 + r * 42}" width="70" height="8" rx="4" fill="#94A3B8"/><rect x="54" y="${129 + r * 42}" width="44" height="7" rx="3.5" fill="#CBD5E1"/>`).join("")}</g>`).join("")
    : `<g transform="translate(120,60)"><rect width="560" height="340" rx="18" fill="#fff" fill-opacity=".96"/><rect width="110" height="340" rx="18" fill="${a}" fill-opacity=".08"/>${[0, 1, 2, 3, 4].map((r) => `<rect x="20" y="${36 + r * 30}" width="70" height="9" rx="4.5" fill="#94A3B8" fill-opacity="${r ? 0.45 : 1}"/>`).join("")}${[0, 1, 2].map((c) => `<rect x="${132 + c * 140}" y="24" width="126" height="70" rx="12" fill="#F1F5F9"/><rect x="${146 + c * 140}" y="40" width="54" height="7" rx="3.5" fill="#94A3B8"/><rect x="${146 + c * 140}" y="60" width="80" height="16" rx="5" fill="${a}"/>`).join("")}<rect x="132" y="112" width="406" height="204" rx="12" fill="#F8FAFC"/>${bars.map((h, i) => `<rect x="${158 + i * 54}" y="${292 - h}" width="26" height="${h}" rx="6" fill="${b}" fill-opacity="${0.45 + i * 0.09}"/>`).join("")}</g>`;
  writeFileSync(
    new URL(`../public/images/portfolio/${name}.svg`, import.meta.url),
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="460" viewBox="0 0 800 460"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><pattern id="p" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#fff" stroke-opacity=".08"/></pattern></defs><rect width="800" height="460" fill="url(#g)"/><rect width="800" height="460" fill="url(#p)"/>${screen}</svg>`,
  );
}
