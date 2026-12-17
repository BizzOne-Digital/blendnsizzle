import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/mongodb";
import MenuItem from "@/models/MenuItem";
import MenuCategory from "@/models/MenuCategory";
import { requireAdmin } from "@/lib/auth";

export const runtime = "nodejs";

const reorderSchema = z.object({
  type: z.enum(["menu", "categories"]),
  ids: z.array(z.string().regex(/^[a-f0-9]{24}$/i)).min(1).max(1000),
});

/** Saves a new display order: each id gets sortOrder = its index in the list. */
export async function PUT(request: NextRequest) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = reorderSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid order data" }, { status: 400 });

  await connectDB();
  const ops = parsed.data.ids.map((id, index) => ({
    updateOne: { filter: { _id: id }, update: { $set: { sortOrder: index } } },
  }));
  if (parsed.data.type === "menu") await MenuItem.bulkWrite(ops);
  else await MenuCategory.bulkWrite(ops);

  return NextResponse.json({ success: true });
}
