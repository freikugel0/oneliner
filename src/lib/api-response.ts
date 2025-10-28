import { NextResponse } from "next/server";

export function errorResponse(
  message: string,
  details: any = null,
  status: number = 400,
) {
  return NextResponse.json(
    {
      error: message,
      details,
    },
    { status },
  );
}
