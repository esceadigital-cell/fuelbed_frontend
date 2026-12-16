"use client";

import { Fragment } from "react";
import { useSearchParams } from "next/navigation";
import styles from "./GuidePath.module.scss";

// One line above the media: "Model / Version / Fuelbed", all in grey. The version is
// only in the link when the model has more than one, so it only shows then.
export default function GuidePath() {
    const searchParams = useSearchParams();
    const parts = [
        searchParams.get("modelTitle"),
        searchParams.get("versionTitle"),
        searchParams.get("fuelbed"),
    ].filter((part): part is string => Boolean(part));

    if (parts.length === 0) return null;

    return (
        <nav className={styles.path} aria-label="This guide">
            {parts.map((part, i) => (
                <Fragment key={i}>
                    {i > 0 && (
                        <span className={styles.separator} aria-hidden="true">
                            /
                        </span>
                    )}
                    <span>{part}</span>
                </Fragment>
            ))}
        </nav>
    );
}

// Empty line of the same height, shown while the page reads the link,
// so the media doesn't jump down when the text appears
export function GuidePathPlaceholder() {
    return <div className={styles.path} aria-hidden="true" />;
}
