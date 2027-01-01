import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { portfolio } from "../../../lib/portfolio";
import { defaultPortrait } from "../../../lib/portraits";
import { author } from "../../../lib/seo";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: "home" }, ...portfolio.map(({ slug }) => ({ slug }))];
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = portfolio.find(item => item.slug === slug);
  if (!project && slug !== "home") return new Response(null, { status: 404 });
  const file = project ? `previews/${project.model}.png` : defaultPortrait.image;
  const raw = await readFile(join(process.cwd(), "public", file));
  const isWebp = file.endsWith(".webp");
  const bytes = isWebp ? await (await import("sharp")).default(raw).png().toBuffer() : raw;
  const mime = isWebp || project ? "png" : "jpeg";
  const src = `data:image/${mime};base64,${bytes.toString("base64")}`;

  return new ImageResponse(
    <div style={{
      display: "flex", width: "100%", height: "100%", padding: 72,
      background: "white", color: "#171717", alignItems: "center", justifyContent: "space-between",
    }}>
      <div style={{ display: "flex", flexDirection: "column", width: 580 }}>
        <div style={{ fontSize: 28, letterSpacing: 3, color: "#1447e6" }}>
          {project ? "ENGINEERING PROJECT" : "PORTFOLIO"}
        </div>
        <div style={{ fontSize: project ? 68 : 90, letterSpacing: -3, lineHeight: 1.08, marginTop: 26 }}>
          {project?.title || author}
        </div>
        <div style={{ fontSize: 32, color: "#525252", marginTop: 36 }}>
          {project ? author : "IoT · Digital twins · 3D engineering"}
        </div>
      </div>
      <img alt="" src={src} width={432} height={project ? 324 : 432} style={{ objectFit: "cover", borderRadius: 8 }} />
    </div>,
    { width: 1200, height: 630 },
  );
}
