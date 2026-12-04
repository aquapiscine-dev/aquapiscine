import { NextResponse } from "next/server";
import { stergeSesiune } from "@/lib/clientAuth";

export async function POST() {
  await stergeSesiune();
  return NextResponse.json({ ok: true });
}
