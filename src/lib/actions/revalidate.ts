"use server";

import { revalidatePath } from "next/cache";

/** Called by admin panel mutations so ISR-cached public pages pick up the change immediately. */
export async function revalidateSite() {
  revalidatePath("/", "layout");
}
