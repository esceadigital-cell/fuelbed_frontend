import { mediaType } from "@/types/types";
import styles from "./MediaBox.module.scss";
import { useEffect, useRef, useState } from "react";
import ImageComponent from "@/components/nestedComponents/imageComponent/ImageComponent";
import VideoComponent from "@/components/nestedComponents/videoComponent/VideoComponent";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/nestedComponents/icons/Icons";

interface MediaBoxProps {
    media: mediaType[];
    label?: string; // shown in the corner, e.g. "Overview · 1 of 2"
}

export default function MediaBox(props: MediaBoxProps) {
    const trackRef = useRef<HTMLDivElement>(null);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        setCurrentIndex(0);
        trackRef.current?.scrollTo({ left: 0, behavior: "instant" });
    }, [props.media]);

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;

        function handleScroll() {
            if (!track) return;
            const index = Math.round(track.scrollLeft / track.clientWidth);
            setCurrentIndex(index);
        }

        track.addEventListener("scroll", handleScroll);
        return () => track.removeEventListener("scroll", handleScroll);
    }, []);

    // Slide track height adjustment to current slide
    /*useEffect(() => {
        const track = trackRef.current;
        const slide = track?.children[currentIndex] as HTMLElement | undefined;
        if (!track || !slide) return;

        function updateHeight() {
            if (track && slide) track.style.height = `${slide.offsetHeight}px`;
        }

        updateHeight();
        const observer = new ResizeObserver(updateHeight);
        observer.observe(slide);

        return () => observer.disconnect();
    }, [currentIndex, props.media]);*/

    // Slide track height adjustment to current slide
    useEffect(() => {
        const track = trackRef.current;
        const slide = track?.children[currentIndex] as HTMLElement | undefined;
        if (!track || !slide) return;

        function updateHeight() {
            if (!track || !slide) return;

            // a video without metadata has a placeholder size; keep the current height until it loads
            const video = slide.querySelector("video");
            if (video && video.readyState < 1) return;

            track.style.height = `${slide.offsetHeight}px`;
        }

        updateHeight();
        const observer = new ResizeObserver(updateHeight);
        observer.observe(slide);

        return () => observer.disconnect();
    }, [currentIndex, props.media]);

    function goToSlide(index: number) {
        const track = trackRef.current;
        if (!track) return;

        const slide = track.children[index] as HTMLElement;
        slide?.scrollIntoView({ behavior: "smooth", inline: "start" });
        setCurrentIndex(index);
    }

    function goToPrevious() {
        goToSlide(Math.max(currentIndex - 1, 0));
    }

    function goToNext() {
        goToSlide(Math.min(currentIndex + 1, props.media.length - 1));
    }

    return (
        <div className={styles.container}>
            {props.media.length > 1 && (
                <div className={styles.mediaPagination}>
                    {props.media.map((_, i) => (
                        <div
                            key={i}
                            className={`${styles.dot} ${currentIndex === i ? styles.activeDot : undefined}`}
                        ></div>
                    ))}
                </div>
            )}
            <div className={styles.wrapper} ref={trackRef}>
                {props.media.map((media) => (
                    <div key={media.id} className={styles.mediaItem}>
                        {media.mime.includes("image") ? (
                            <ImageComponent image={media} />
                        ) : media.mime.includes("video") ? (
                            <VideoComponent video={media} />
                        ) : null}
                    </div>
                ))}
            </div>

            {props.media.length > 1 && (
                <div className={styles.navButtons}>
                    <button
                        type="button"
                        aria-label="Previous image"
                        className={`${styles.navBtn} ${styles.prev}`}
                        onClick={goToPrevious}
                        disabled={currentIndex === 0}
                    >
                        <ChevronLeftIcon size={20} />
                    </button>
                    <button
                        type="button"
                        aria-label="Next image"
                        className={`${styles.navBtn} ${styles.next}`}
                        onClick={goToNext}
                        disabled={currentIndex === props.media.length - 1}
                    >
                        <ChevronRightIcon size={20} />
                    </button>
                </div>
            )}

            {props.label && (
                <span className={styles.mediaTag}>
                    {props.media.length > 1
                        ? `${props.label} · ${currentIndex + 1} of ${props.media.length}`
                        : props.label}
                </span>
            )}
        </div>
    );
}
