import { openai } from "@/lib/openai/ai";
import { errorResponse } from "@/lib/api-response";
import { createGenerationSchema } from "@/schemas/generation.schema";
import { NextResponse } from "next/server";
import z from "zod";
import { STYLE_PRESETS } from "@/lib/openai/presets";
import OpenAI from "openai";

const BASE_SYSTEM = [
  "Expand the user's single daily sentence into a warm, first-person reflective journal entry.",
  "Length: strictly 120–180 words (do not exceed 180).",
  "Keep the user's meaning; do not invent facts or names.",
  "Subtle sensory detail is OK; avoid advice or moralizing.",
  "No headings, no quotes, no emojis.",
  "Detect the language of the user's input automatically and write the output in that same language.",
  "Return only the paragraph text.",
].join("\n");

export async function POST(req: Request) {
  const json = await req.json().catch(() => null);
  if (!json) {
    return errorResponse("Invalid JSON", null, 400);
  }

  const parsedBody = createGenerationSchema.safeParse(json);
  if (!parsedBody.success) {
    return errorResponse(
      "Invalid request body",
      z.treeifyError(parsedBody.error).properties,
      400,
    );
  }

  const { prompt, style } = parsedBody.data;
  const preset = STYLE_PRESETS[style];

  const system = [BASE_SYSTEM, preset.addendum].join("\n");

  try {
    type Msg = OpenAI.Chat.Completions.ChatCompletionMessageParam;

    const messages: Msg[] = [
      { role: "system", content: system } as const,
      ...(preset.fewshot ?? []).flatMap<Msg>((ex) => [
        { role: "user", content: ex.user } as const,
        { role: "assistant", content: ex.assistant } as const,
      ]),
      { role: "user", content: prompt.trim() } as const,
    ];

    const stream = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      stream: true,
      temperature: preset.params?.temperature ?? 0.7,
      presence_penalty: preset.params?.presence_penalty,
      frequency_penalty: preset.params?.frequency_penalty,
      max_tokens: preset.params?.max_tokens ?? 280,
      messages,
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream<Uint8Array>({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const delta = chunk.choices?.[0]?.delta?.content;
            if (delta) controller.enqueue(encoder.encode(delta));
          }
        } finally {
          controller.close();
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        "X-Accel-Buffering": "no",
      },
    });
  } catch (e: any) {
    return NextResponse.json(
      { error: e?.message ?? "Upstream failed" },
      { status: 500 },
    );
  }
}
