import { errorResponse } from "@/lib/api-response";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { idParamSchema } from "@/schemas/generic.schema";
import { updateJournalSchema } from "@/schemas/journal.schema";
import { NextResponse } from "next/server";
import z from "zod";

export async function PUT(
  req: Request,
  ctx: RouteContext<"/api/journals/[id]">,
) {
  const params = await ctx.params;
  const session = await auth();

  const parsedParams = idParamSchema.safeParse(params);
  if (!parsedParams.success) {
    return errorResponse(
      "Invalid path params",
      z.treeifyError(parsedParams.error).properties,
      400,
    );
  }
  const id = parsedParams.data.id;

  const json = await req.json().catch(() => null);
  if (!json) {
    return errorResponse("Invalid JSON", null, 400);
  }

  const parsedBody = updateJournalSchema.safeParse(json);
  if (!parsedBody.success) {
    return errorResponse(
      "Invalid request body",
      z.treeifyError(parsedBody.error).properties,
      400,
    );
  }

  const existing = await prisma.journal.findUnique({
    where: { id },
  });

  if (!existing || existing.userId !== session?.user?.id) {
    return errorResponse("Journal not found", null, 404);
  }

  const updated = await prisma.journal.update({
    where: { id },
    data: {
      ...(parsedBody.data.content && { content: parsedBody.data.content }),
      ...(parsedBody.data.date && { date: new Date(parsedBody.data.date) }),
    },
  });

  return NextResponse.json(updated);
}

export async function DELETE(
  _req: Request,
  ctx: RouteContext<"/api/journals/[id]">,
) {
  const params = await ctx.params;
  const session = await auth();

  const parsedParams = idParamSchema.safeParse(params);
  if (!parsedParams.success) {
    return errorResponse(
      "Invalid path params",
      z.treeifyError(parsedParams.error).properties,
      400,
    );
  }

  const { id } = parsedParams.data;

  const journal = await prisma.journal.findFirst({
    select: { id: true },
    where: {
      id,
      userId: session?.user?.id,
    },
  });

  if (!journal) {
    return errorResponse("Journal not found", null, 404);
  }

  await prisma.journal.delete({
    where: { id },
  });

  return new Response(null, { status: 204 });
}
