import { NextRequest, NextResponse } from "next/server";
import { generateLogo } from "@/lib/logoGen";
import { writeFile } from "fs/promises";
import path from "path";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const style: string | undefined = body.style;

    const pngBuffer = await generateLogo(style);

    // Optionally save to /public so it can be used as a static asset
    if (body.save) {
      const publicPath = path.join(process.cwd(), "public", "logo-generated.png");
      await writeFile(publicPath, pngBuffer);
    }

    return new NextResponse(new Uint8Array(pngBuffer), {
      headers: {
        "Content-Type": "image/png",
        "Content-Disposition": "inline; filename=logo.png",
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Logo generation failed";
    console.error("[logo/generate]", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
