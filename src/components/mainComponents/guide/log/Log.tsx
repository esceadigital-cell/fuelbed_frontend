"use client";

import { log } from "@/types/types";
import styles from "./Log.module.scss";
import { useEffect, useState } from "react";
import MediaBox from "./mediaBox/MediaBox";

interface LogProps {
    log: log;
    logIndex: number;
}

const stepLabels = {
    rotation: "Rotation",
    overview: "Wide-angle",
    closeup: "Close-up",
};

export default function Log(props: LogProps) {
    const [currentStep, setCurrentStep] = useState<"rotation" | "overview" | "closeup" | "">("");

    useEffect(() => {
        setCurrentStep(
            props.log.rotating3d?.length > 0
                ? "rotation"
                : props.log.overviewPlacement?.length > 0
                  ? "overview"
                  : props.log.closeupPlacement?.length > 0
                    ? "closeup"
                    : "",
        );
    }, [props.log]);

    const currentMedia =
        currentStep === "rotation"
            ? props.log.rotating3d
            : currentStep === "overview"
              ? props.log.overviewPlacement
              : currentStep === "closeup"
                ? props.log.closeupPlacement
                : null;

    return (
        <div className={styles.wrapper}>
            <div className={styles.allMediaWrapper}>
                <div className={styles.mediaWrapper}>
                    {currentStep && currentMedia && (
                        <MediaBox media={currentMedia} label={stepLabels[currentStep]} />
                    )}
                </div>

                <div className={styles.stepBtns} role="tablist" aria-label="View">
                    {props.log.rotating3d && props.log.rotating3d.length > 0 && (
                        <button
                            type="button"
                            role="tab"
                            aria-selected={currentStep === "rotation"}
                            className={`${currentStep === "rotation" ? styles.active : ""}`}
                            onClick={() => setCurrentStep("rotation")}
                        >
                            {stepLabels.rotation}
                        </button>
                    )}
                    {props.log.overviewPlacement && props.log.overviewPlacement.length > 0 && (
                        <button
                            type="button"
                            role="tab"
                            aria-selected={currentStep === "overview"}
                            className={`${currentStep === "overview" ? styles.active : ""} ${styles.middleBtn}`}
                            onClick={() => setCurrentStep("overview")}
                        >
                            {stepLabels.overview}
                        </button>
                    )}
                    {props.log.closeupPlacement && props.log.closeupPlacement.length > 0 && (
                        <button
                            type="button"
                            role="tab"
                            aria-selected={currentStep === "closeup"}
                            className={`${currentStep === "closeup" ? styles.active : ""}`}
                            onClick={() => setCurrentStep("closeup")}
                        >
                            {stepLabels.closeup}
                        </button>
                    )}
                </div>
            </div>

            {props.log.logText && (
                <div className={styles.logTextWrapper}>
                    <p className={styles.logNumber}>LOG {props.logIndex + 1}</p>
                    <p className={styles.logText}>{props.log.logText}</p>
                </div>
            )}
        </div>
    );
}
