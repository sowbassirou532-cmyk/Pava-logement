import { NextResponse } from "next/server";
import { db } from "@/db";
import { ownerLeads } from "@/db/schema";
import { eq, or, sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const result = await db
      .select({ count: sql<number>`count(*)` })
      .from(ownerLeads)
      .where(
        or(
          eq(ownerLeads.status, "pending"),
          eq(ownerLeads.status, "en attente")
        )
      );

    return NextResponse.json(
      { pendingCount: Number(result[0]?.count || 0) },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (error) {
    console.error("Erreur compteur des demandes PAVA :", error);
    return NextResponse.json(
      { error: "Impossible de charger les demandes en attente." },
      { status: 500 }
    );
  }
}
