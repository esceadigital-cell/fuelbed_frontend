"use client";

import { useSearchParams } from "next/navigation";
import styles from "./GuideTitles.module.scss";

export default function GuideTitles() {
    const searchParams = useSearchParams();
    const modelTitle = searchParams.get("modelTitle");
    const versionTitle = searchParams.get("versionTitle");
    const fuelbed = searchParams.get("fuelbed");

    if (!modelTitle && !versionTitle && !fuelbed) return null;

    return (
        <div className={styles.rows}>
            {modelTitle && (
                <p className={styles.row}>
                    <span className={styles.label}>Model</span>
                    <span className={styles.value}>{modelTitle}</span>
                </p>
            )}
            {versionTitle && (
                <p className={styles.row}>
                    <span className={styles.label}>Version</span>
                    <span className={styles.value}>{versionTitle}</span>
                </p>
            )}
            {fuelbed && (
                <p className={styles.row}>
                    <span className={styles.label}>Fuelbed</span>
                    <span className={styles.value}>{fuelbed}</span>
                </p>
            )}
        </div>
    );
}
