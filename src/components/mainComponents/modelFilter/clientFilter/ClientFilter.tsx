"use client";

import { fuelType, model } from "@/types/types";
import styles from "./ClientFilter.module.scss";
import { useEffect, useState } from "react";
import ModelPopup from "../modelPopup/ModelPopup";
import Link from "next/link";
import { DownloadedGuide, getDownloadedGuides } from "@/lib/offlineGuide";
import { ArrowCircleRightIcon, ChevronDownIcon } from "@/components/nestedComponents/icons/Icons";

interface ClientFilterProps {
    models: model[];
    fuelTypes: fuelType[];
}

export default function ClientFilter(props: ClientFilterProps) {
    const [selectedFuelType, setSelectedFuelType] = useState<string | null>(null);
    const [modelSearch, setModelSearch] = useState<string>("");
    const [selectedModel, setSelectedModel] = useState<model | null>(null);
    const [downloadedGuides, setDownloadedGuides] = useState<DownloadedGuide[]>([]);
    const [downloadedGuidesAreShown, setDownloadedGuidesAreShown] = useState<boolean>(false);

    useEffect(() => {
        getDownloadedGuides().then(setDownloadedGuides);
    }, []);

    const filteredModels = props.models.filter((model) => {
        const matchesSearch = model.title.toLowerCase().includes(modelSearch.toLowerCase());
        const matchesFuelType =
            selectedFuelType === null || model.fueltype?.title === selectedFuelType;
        return matchesSearch && matchesFuelType;
    });

    function clickFuelTypeBtn(type: string) {
        if (selectedFuelType === type) {
            setSelectedFuelType(null);
        } else {
            setSelectedFuelType(type);
        }
    }

    function closeModelPopup() {
        setSelectedModel(null);
    }

    return (
        <section className={styles.wrapper}>
            <div className={styles.controls}>
                {/* DOWNLOADED GUIDES */}
                {downloadedGuides.length > 0 && (
                    <div className={styles.downloadedGuidesWrapper}>
                        <button
                            type="button"
                            className={styles.downloadedGuidesDropDownTopBar}
                            aria-expanded={downloadedGuidesAreShown}
                            onClick={() => setDownloadedGuidesAreShown((prev) => !prev)}
                        >
                            <span>Downloaded guides</span>
                            <span className={styles.downloadedGuidesMeta}>
                                <span className={styles.count}>{downloadedGuides.length}</span>
                                <span
                                    className={`${styles.arrowIconWrapper} ${downloadedGuidesAreShown ? styles.isOpen : ""}`}
                                >
                                    <ChevronDownIcon size={16} />
                                </span>
                            </span>
                        </button>
                        {downloadedGuidesAreShown && (
                            <ul className={styles.downloadedGuidesList}>
                                {downloadedGuides.map((g) => (
                                    <li key={g.id}>
                                        <Link
                                            href={{
                                                pathname: `/guide/${g.id}`,
                                                query: {
                                                    modelTitle: g.modelTitle,
                                                    ...(g.versionTitle && {
                                                        versionTitle: g.versionTitle,
                                                    }),
                                                    ...(g.fuelbedTitle && {
                                                        fuelbed: g.fuelbedTitle,
                                                    }),
                                                },
                                            }}
                                        >
                                            <span>
                                                {[g.modelTitle, g.versionTitle, g.fuelbedTitle]
                                                    .filter(Boolean)
                                                    .join(" - ")}
                                            </span>
                                            <span className={styles.openText}>
                                                Open
                                                <ArrowCircleRightIcon size={20} />
                                            </span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                )}

                <h1 className={styles.heading}>Select model</h1>

                {/* SEARCH */}
                <input
                    className={styles.searchInput}
                    type="search"
                    placeholder="Search model"
                    aria-label="Search models"
                    value={modelSearch}
                    onChange={(e) => {
                        setModelSearch(e.target.value);
                    }}
                />

                {/* FUEL TYPES FILTER BUTTONS */}
                {props.fuelTypes && props.fuelTypes.length > 0 && (
                    <div className={styles.fuelTypeFilterButtonsWrapper}>
                        <h2 className={styles.fueltypeFilterHeading}>Filter by fuel type</h2>
                        <div className={styles.fuelTypeBtns}>
                            {props.fuelTypes.map((type: fuelType) => (
                                <button
                                    key={type.id}
                                    type="button"
                                    aria-pressed={selectedFuelType === type.title}
                                    className={`${styles.fuelTypeBtn} ${selectedFuelType === type.title ? styles.selectedType : ""}`}
                                    onClick={() => clickFuelTypeBtn(type.title)}
                                >
                                    {type.title}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

            </div>

            {/* ALL MODELS */}
            <div className={styles.modelsContainer}>
                <div className={styles.modelsHeadingRow}>
                    <h2 className={styles.modelsHeading}>Models</h2>
                    <span className={styles.count}>
                        {filteredModels.length} {filteredModels.length === 1 ? "model" : "models"}
                    </span>
                </div>

                {filteredModels.length > 0 ? (
                    /* MODEL BUTTONS */
                    <div className={styles.modelBtnsContainer}>
                        {filteredModels.map((model: model) => (
                            <div key={model.id}>
                                <button
                                    type="button"
                                    className={styles.modelBtn}
                                    onClick={() => setSelectedModel(model)}
                                >
                                    <span className={styles.modelTitle}>{model.title}</span>
                                    <span className={styles.modelMeta}>
                                        {model.fueltype?.title && (
                                            <span className={styles.fuelLabel}>
                                                {model.fueltype.title}
                                            </span>
                                        )}
                                        <ArrowCircleRightIcon size={24} />
                                    </span>
                                </button>

                                {/* MODEL POPUP */}
                                {selectedModel && selectedModel === model && (
                                    <ModelPopup
                                        model={selectedModel}
                                        closePopup={closeModelPopup}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className={styles.emptyText}>
                        {modelSearch.trim()
                            ? `No models match “${modelSearch.trim()}”.`
                            : "No models found."}
                    </p>
                )}
            </div>
        </section>
    );
}
