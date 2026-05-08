import { NextResponse } from "next/server";
import { runSimulation } from "@/lib/pool";
import { simulateDimension } from "@/lib/ollama";
import { type Habits, type DimensionKey } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.habits || typeof body.habits !== "object") {
      return NextResponse.json(
        { error: "Missing or invalid 'habits' field" },
        { status: 400 }
      );
    }

    const userContext =
      typeof body.userContext === "string" && body.userContext.trim()
        ? body.userContext.trim()
        : undefined;

    const simulateFn = userContext
      ? (habits: Habits, dim: DimensionKey) =>
          simulateDimension(habits, dim, userContext)
      : simulateDimension;

    const result = await runSimulation(body.habits, { simulateFn });
    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
