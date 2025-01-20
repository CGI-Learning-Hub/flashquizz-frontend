import fs from "fs";
import { NextResponse } from "next/server";
import path from "path";

export async function GET() {
  const theme = process.env.NEXT_PUBLIC_THEME || "default";
  const imagesDir = path.join(process.cwd(), "public", "images", theme);

  try {
    const files = await fs.promises.readdir(imagesDir);
    const imageFiles = files.filter(file => /\.(jpg|jpeg|png|gif|svg)$/.test(file));
    return NextResponse.json(imageFiles);
  } catch (err) {
    return NextResponse.json({ error: "Impossible de lire le répertoire des images" }, { status: 500 });
  }
}
