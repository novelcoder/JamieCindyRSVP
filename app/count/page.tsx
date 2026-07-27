import { getTotalAttending } from "../../lib/appwrite-server";
import { RefreshButton } from "./refresh-button";
import styles from "./count.module.css";

export const dynamic = "force-dynamic";

export default async function CountPage() {
  const count = await getTotalAttending();

  return (
    <main className={styles.page}>
      <div className={styles.wrap}>
        <span className={styles.count}>{count}</span>
        <RefreshButton />
      </div>
    </main>
  );
}
