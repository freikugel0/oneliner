import { errorResponse } from "@/lib/api-response";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import {
  createJournalSchema,
  getJournalsQuerySchema,
} from "@/schemas/journal.schema";
import { NextResponse } from "next/server";
import z from "zod";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const queryObject = Object.fromEntries(searchParams.entries());

  const parsed = getJournalsQuerySchema.safeParse(queryObject);
  if (!parsed.success) {
    return errorResponse(
      "Invalid query params",
      z.treeifyError(parsed.error).properties,
      400,
    );
  }

  const { limit, cursor, q } = parsed.data;

  const journals = await prisma.journal.findMany({
    where: q
      ? {
          content: {
            contains: q,
            mode: "insensitive",
          },
        }
      : undefined,

    orderBy: [{ date: "desc" }, { id: "desc" }],

    take: limit + 1,

    ...(cursor !== undefined &&
      cursor !== null && {
        cursor: { id: Number(cursor) },
        skip: 1,
      }),
  });

  const page = journals.slice(0, limit);

  const nextCursor =
    journals.length > limit ? (page[page.length - 1]?.id ?? null) : null;

  return NextResponse.json({
    data: page,
    nextCursor,
  });
}

export async function POST(req: Request) {
  const session = await auth();

  const json = await req.json().catch(() => null);
  if (!json) {
    return errorResponse("Invalid JSON", null, 400);
  }

  const parsedBody = createJournalSchema.safeParse(json);
  if (!parsedBody.success) {
    return errorResponse(
      "Invalid request body",
      z.treeifyError(parsedBody.error).properties,
      400,
    );
  }

  const { content, date } = parsedBody.data;

  const newJournal = await prisma.journal.create({
    data: {
      content,
      date: date ? new Date(date) : new Date(),
      userId: session?.user?.id!,
    },
  });

  return NextResponse.json(newJournal, { status: 200 });
}

export async function DELETE() {
  const session = await auth();
  if (!session?.user?.id) {
    return errorResponse("Unauthorized", null, 401);
  }

  const result = await prisma.journal.deleteMany({
    where: { userId: session.user.id },
  });

  return NextResponse.json(
    { data: { deleted: result.count } },
    { status: 200 },
  );
}
