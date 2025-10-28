import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { z } from "zod";
import { errorResponse } from "@/lib/api-response";
import prisma from "@/lib/prisma";
import { STYLE_KEYS } from "@/lib/openai/presets";

const AiStyleEnum = z.enum(STYLE_KEYS);

const patchSchema = z
  .object({
    aiStyle: AiStyleEnum.optional(),
  })
  .strict()
  .refine((v) => Object.keys(v).length > 0, {
    message: "Empty payload",
  });

export async function GET() {
  const session = await auth();
  const userId = session?.user?.id!;

  const prefs = await prisma.userPreferences.upsert({
    where: { userId },
    update: {},
    create: { userId },
  });

  return NextResponse.json({ data: prefs });
}

export async function PATCH(req: Request) {
  const session = await auth();
  const userId = session?.user?.id!;

  const json = await req.json().catch(() => null);
  if (!json) {
    return errorResponse("Invalid JSON", null, 400);
  }

  const parsed = patchSchema.safeParse(json);
  if (!parsed.success) {
    return errorResponse(
      "Invalid request body",
      z.treeifyError(parsed.error).properties,
      400,
    );
  }

  const data = parsed.data;

  const updated = await prisma.userPreferences.upsert({
    where: { userId },
    update: data,
    create: { userId, ...data },
  });

  return NextResponse.json({ data: updated });
}
