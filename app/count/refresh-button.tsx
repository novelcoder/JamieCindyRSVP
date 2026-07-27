"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import styles from "./count.module.css";

export function RefreshButton() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <button
      type="button"
      className={styles.button}
      disabled={isPending}
      onClick={() => startTransition(() => router.refresh())}
    >
      {isPending ? "Refreshing…" : "Refresh"}
    </button>
  );
}
