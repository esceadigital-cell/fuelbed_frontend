"use client";

import { guide } from "@/types/types";
import styles from "./Guide.module.scss";
import React, { useEffect, useRef, useState, useLayoutEffect, Suspense } from "react";
import Log from "./log/Log";
import VideoComponent from "@/components/nestedComponents/videoComponent/VideoComponent";
import {
    downloadGuideForOffline,
    removeGuideDownload,
    isGuideDownloaded,
} from "@/lib/offlineGuide";
import Checklist from "../checklist/Checklist";
import GuideTitles from "./guideTitles/GuideTitles";
import GuidePath, { GuidePathPlaceholder } from "./guidePath/GuidePath";
import Spinner from "@/components/nestedComponents/spinner/Spinner";
import Link from "next/link";
import {
    ArrowCircleLeftIcon,
    ArrowCircleRightIcon,
    CheckIcon,
    CloseIcon,
    DownloadDoneIcon,
    DownloadIcon,
    HomeIcon,
    InfoIcon,
    LogSearchIcon,
} from "@/components/nestedComponents/icons/Icons";

interface GuideProps {
    guide: guide;
}

export default function Guide(props: GuideProps) {
    const logs = props.guide.logs;

    console.log(props.guide);

    const [currentLogIndex, setCurrentLogIndex] = useState<number>(0);
    const [guideTextIsShown, setGuideTextIsShown] = useState<boolean>(true);
    const [burgerMenuIsShown, setBurgerMenuIsShown] = useState<boolean>(false);
    const [logPreviewIndex, setLogPreviewIndex] = useState<number | null>(null);
    const [downloadPopupIsOpen, setDownloadPopupIsOpen] = useState<boolean>(false);
    const [checklistIsShown, setChecklistIsShown] = useState<boolean>(false);
    const [isDownloading, setIsDownloading] = useState<boolean>(false);

    const menuRef = useRef<HTMLDivElement>(null);

    //new sw
    const [isDownloaded, setIsDownloaded] = useState(false);

    useEffect(() => {
        isGuideDownloaded(props.guide.documentId).then(setIsDownloaded);
    }, [props.guide.documentId]);

    async function handleDownload() {
        const params = new URLSearchParams(window.location.search);
        setIsDownloading(true);

        try {
            await downloadGuideForOffline(
                props.guide,
                params.get("modelTitle") ?? "",
                params.get("versionTitle") ?? "",
                params.get("fuelbed") ?? "",
            );
            setIsDownloaded(true);
            return true;
        } catch (err) {
            console.error("Download failed:", err);
            alert("The download failed. Please check your connection and try again.");
            return false;
        } finally {
            setIsDownloading(false);
        }
    }

    async function handleRemoveDownload() {
        await removeGuideDownload(props.guide.documentId);
        setIsDownloaded(false);
    }
    //new sw end

    const currentLog = logs[currentLogIndex];

    function goToPrevious() {
        setCurrentLogIndex((prev) => Math.max(prev - 1, 0));
    }

    function goToNext() {
        setCurrentLogIndex((prev) => Math.min(prev + 1, logs.length - 1));
    }

    function closeInfoPopup() {
        setGuideTextIsShown(false);
    }

    function toggleInfoPopup(e: React.MouseEvent) {
        e.stopPropagation();
        if (guideTextIsShown) {
            closeInfoPopup();
        } else {
            setGuideTextIsShown(true);
        }
    }

    const HOLD_DELAY = 300; // ms before a press counts as a hold
    const MOVE_TOLERANCE = 10; // px of movement allowed before the hold activates

    const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const didHold = useRef<boolean>(false);
    const pressStart = useRef<{ x: number; y: number } | null>(null);
    const previewRef = useRef<HTMLDivElement>(null);
    const [previewOffsetY, setPreviewOffsetY] = useState(0);

    useLayoutEffect(() => {
        if (logPreviewIndex === null || !previewRef.current || !menuRef.current) {
            setPreviewOffsetY(0);
            return;
        }

        const rect = previewRef.current.getBoundingClientRect();
        const menuRect = menuRef.current.getBoundingClientRect();
        const margin = 16;

        // the menu clips its children, so stay inside the menu, not the window
        const minTop = Math.max(menuRect.top, 0) + margin;
        const maxBottom = Math.min(menuRect.bottom, window.innerHeight) - margin;

        let offset = 0;
        if (rect.top < minTop) {
            offset = minTop - rect.top;
        } else if (rect.bottom > maxBottom) {
            offset = maxBottom - rect.bottom;
        }

        setPreviewOffsetY(offset);
    }, [logPreviewIndex]);

    function clearHoldTimer() {
        if (holdTimer.current) {
            clearTimeout(holdTimer.current);
            holdTimer.current = null;
        }
    }

    function startPreview(e: React.PointerEvent<HTMLButtonElement>, i: number) {
        didHold.current = false;
        pressStart.current = { x: e.clientX, y: e.clientY };

        // keep getting pointer events on this button even after the finger moves off it
        e.currentTarget.setPointerCapture(e.pointerId);

        clearHoldTimer();
        holdTimer.current = setTimeout(() => {
            didHold.current = true;
            setLogPreviewIndex(i);
        }, HOLD_DELAY);
    }

    function handlePointerMove(e: React.PointerEvent<HTMLButtonElement>) {
        // before the hold activates: moving means the user wants to scroll, so cancel
        if (!holdTimer.current || !pressStart.current) return;

        const dx = e.clientX - pressStart.current.x;
        const dy = e.clientY - pressStart.current.y;
        if (Math.hypot(dx, dy) > MOVE_TOLERANCE) {
            clearHoldTimer();
        }
    }

    function endPreview() {
        clearHoldTimer();
        pressStart.current = null;
        setLogPreviewIndex(null);
    }

    function handleLogBtnClick(i: number) {
        // released after a hold → it was a preview, not a jump
        if (didHold.current) {
            didHold.current = false;
            return;
        }
        setBurgerMenuIsShown(false);
        setCurrentLogIndex(i);
    }

    // while a preview is showing, block scrolling so the finger can move freely
    useEffect(() => {
        if (logPreviewIndex === null) return;

        const preventScroll = (e: TouchEvent) => e.preventDefault();
        document.addEventListener("touchmove", preventScroll, { passive: false });

        return () => document.removeEventListener("touchmove", preventScroll);
    }, [logPreviewIndex]);

    // clean up the timer if the component unmounts mid-hold
    useEffect(() => clearHoldTimer, []);

    return (
        <section
            className={`${styles.wrapper} ${
                currentLogIndex === logs.length - 1 && props.guide.end_of_installation_checklist
                    ? styles.checklistBtnIsVisible
                    : undefined
            }`}
        >
            {/* MODEL / VERSION / FUELBED */}
            <Suspense fallback={<GuidePathPlaceholder />}>
                <GuidePath />
            </Suspense>

            {/* SPECIFIC LOG */}
            <div className={styles.logZIndex}>
                <Log log={currentLog} logIndex={currentLogIndex} />
            </div>

            {/* LOG NAV BUTTONS */}
            <div className={styles.logsNavBar}>
                <div className={styles.changeLogBtns}>
                    <button
                        type="button"
                        aria-label="Previous log"
                        className={`${styles.changeLogBtn} ${styles.previousLogBtn}`}
                        onClick={goToPrevious}
                        disabled={currentLogIndex === 0}
                    >
                        <ArrowCircleLeftIcon size={24} />
                    </button>
                    <h1 className={styles.logCount}>
                        Log <span className={styles.currentLogCount}>{currentLogIndex + 1}</span> of{" "}
                        {logs.length}
                    </h1>
                    <button
                        type="button"
                        aria-label="Next log"
                        className={`${styles.changeLogBtn} ${styles.nextLogBtn}`}
                        onClick={goToNext}
                        disabled={currentLogIndex === logs.length - 1}
                    >
                        <ArrowCircleRightIcon size={24} />
                    </button>
                </div>
                {currentLogIndex === logs.length - 1 &&
                    props.guide.end_of_installation_checklist && (
                        <button
                            type="button"
                            className={styles.checklistBtn}
                            onClick={() => setChecklistIsShown(true)}
                        >
                            <span className={styles.checklistBtnIcon}>
                                <CheckIcon size={14} strokeWidth={2.5} />
                            </span>
                            Go to installation checklist
                        </button>
                    )}
            </div>

            {/* CHECKLIST */}
            {checklistIsShown && props.guide.end_of_installation_checklist?.checkpoints && (
                <div className={styles.checklistWrapper}>
                    <Checklist
                        checklist={props.guide.end_of_installation_checklist.checkpoints}
                        closeChecklist={() => setChecklistIsShown(false)}
                    />
                </div>
            )}

            {/* BOTTOM HEADER */}
            <div className={styles.guideHeader}>
                <div className={styles.leftIconsWrapper}>
                    <div className={styles.guideInfoTextWrapper}>
                        <div className={styles.infoIconWrapper} onClick={toggleInfoPopup}>
                            <button
                                type="button"
                                className={`${styles.bgColor} ${styles.barBtn}`}
                                aria-label="About this guide"
                            >
                                <InfoIcon size={22} />
                            </button>

                            {guideTextIsShown && (
                                <div
                                    className={`${styles.bgLayer}`}
                                    onClick={toggleInfoPopup}
                                ></div>
                            )}
                            <div
                                className={`${styles.guideText} ${guideTextIsShown ? styles.isShown : undefined}`}
                                onClick={(e) => e.stopPropagation()}
                                //onTransitionEnd={handleGuideTextTransitionEnd}
                            >
                                <Suspense fallback={null}>
                                    <GuideTitles />
                                </Suspense>
                                {props.guide.guideText && props.guide.guideText.length > 0 && (
                                    <p>{props.guide.guideText}</p>
                                )}
                                <button type="button" onClick={closeInfoPopup}>
                                    OK
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* DOWNLOAD BUTTON */}
                    <div className={styles.downloadWrapper}>
                        <div
                            className={`${styles.bgColor} ${downloadPopupIsOpen ? styles.increseZIndex : undefined}`}
                        >
                            <button
                                type="button"
                                className={`${styles.downloadIcon} ${styles.barBtn}`}
                                aria-label={isDownloaded ? "Guide downloaded" : "Download guide"}
                                onClick={() => setDownloadPopupIsOpen((prev) => !prev)}
                            >
                                {isDownloaded ? <DownloadDoneIcon size={22} /> : <DownloadIcon size={22} />}
                            </button>
                        </div>
                        {downloadPopupIsOpen && (
                            <div
                                className={styles.bgLayerDownloadPopup}
                                onClick={() => setDownloadPopupIsOpen(false)}
                            ></div>
                        )}

                        <div
                            className={`${styles.downloadPopup} ${downloadPopupIsOpen ? styles.isOpen : undefined}`}
                        >
                            <h2 className={styles.downloadHeading}>
                                {isDownloading
                                    ? "Downloading guide"
                                    : isDownloaded
                                      ? "This guide is downloaded"
                                      : "Download this guide for offline use"}
                            </h2>

                            {isDownloading ? (
                                <div className={styles.spinnerWrapper} role="status">
                                    <Spinner />
                                    <p>Downloading. This can take a while.</p>
                                </div>
                            ) : (
                                <p className={styles.downloadText}>
                                    {isDownloaded
                                        ? "Find it under Downloaded guides on the home screen. It works without signal."
                                        : `Saves all ${logs.length} logs to this device so the guide opens without signal. This can take a while.`}
                                </p>
                            )}

                            {isDownloaded ? (
                                <div className={styles.downloadBtnsContainer}>
                                    <button
                                        type="button"
                                        className={styles.downloadBtn}
                                        onClick={() => {
                                            handleRemoveDownload();
                                            setDownloadPopupIsOpen(false);
                                        }}
                                    >
                                        Remove
                                    </button>
                                    <button
                                        type="button"
                                        className={`${styles.downloadBtn} ${styles.primaryBtn}`}
                                        onClick={() => setDownloadPopupIsOpen(false)}
                                    >
                                        Done
                                    </button>
                                </div>
                            ) : (
                                !isDownloading && (
                                    <div className={styles.downloadBtnsContainer}>
                                        <button
                                            type="button"
                                            className={styles.downloadBtn}
                                            onClick={() => setDownloadPopupIsOpen(false)}
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="button"
                                            className={`${styles.downloadBtn} ${styles.primaryBtn}`}
                                            disabled={isDownloading}
                                            onClick={async () => {
                                                const success = await handleDownload();
                                                if (success) {
                                                    setTimeout(() => {
                                                        setDownloadPopupIsOpen(false);
                                                    }, 2000);
                                                }
                                            }}
                                        >
                                            Download
                                        </button>
                                    </div>
                                )
                            )}
                        </div>
                    </div>
                </div>

                <Link
                    className={`${styles.homeIconLink} ${styles.barBtn}`}
                    href={"/"}
                    aria-label="Go to homepage"
                >
                    <HomeIcon size={22} />
                </Link>

                {/* BURGER MENU */}
                {/* ICON */}
                <button
                    type="button"
                    aria-label="Jump to log"
                    className={`${styles.burgerIconWrapper} ${styles.barBtn}`}
                    onClick={() => setBurgerMenuIsShown((prev) => !prev)}
                >
                    <LogSearchIcon size={22} />
                </button>

                {/* MENU */}
                <div
                    ref={menuRef}
                    className={`${styles.burgerMenu} ${burgerMenuIsShown ? styles.isOpen : undefined}`}
                >
                    <div className={styles.stickyContent}>
                        <div className={styles.burgerMenuTopRow}>
                            <h2 className={styles.burgerMenuHeading}>Jump to log</h2>
                            <button
                                type="button"
                                aria-label="Close log menu"
                                className={styles.closeIconBtn}
                                onClick={() => setBurgerMenuIsShown(false)}
                            >
                                <CloseIcon size={20} />
                            </button>
                        </div>

                        <p className={styles.menuInstructions}>
                            Hold a log to preview it. Tap it to go there.
                        </p>
                    </div>

                    <div className={styles.logBtnsWrapper}>
                        {props.guide.logs.map((log, i) => (
                            <button
                                key={log.id}
                                className={styles.logBtn}
                                onClick={() => handleLogBtnClick(i)}
                                onPointerDown={(e) => startPreview(e, i)}
                                onPointerMove={handlePointerMove}
                                onPointerUp={endPreview}
                                onPointerCancel={endPreview}
                                onContextMenu={(e) => e.preventDefault()}
                            >
                                <span>Log {i + 1}</span>
                                {i === currentLogIndex && (
                                    <span className={styles.currentMarker}>
                                        Current
                                        <span className={styles.currentDot}></span>
                                    </span>
                                )}
                                {/* LOG PREVIEW POPUP */}
                                {logPreviewIndex === i && (
                                    <div
                                        className={styles.previewWrapper}
                                        ref={previewRef}
                                        style={
                                            {
                                                "--offset-y": `${previewOffsetY}px`,
                                            } as React.CSSProperties
                                        }
                                    >
                                        {log.rotating3d[0] ? (
                                            <>
                                                <VideoComponent
                                                    video={log.rotating3d[0]}
                                                    noControls
                                                />
                                                <div className={styles.previewSpinner}>
                                                    <Spinner isGrey />
                                                </div>
                                            </>
                                        ) : (
                                            <p className={styles.noPreviewMessage}>
                                                No identification media available for this log
                                            </p>
                                        )}
                                    </div>
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* BURGER MENU BACKGROUND LAYER */}
                {burgerMenuIsShown && (
                    <div
                        className={styles.burgerMenuBgLayer}
                        onClick={() => setBurgerMenuIsShown(false)}
                    ></div>
                )}
            </div>
        </section>
    );
}
