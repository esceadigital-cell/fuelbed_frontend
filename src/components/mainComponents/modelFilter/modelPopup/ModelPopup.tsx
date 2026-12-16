import { model, version } from "@/types/types";
import styles from "./ModelPopup.module.scss";
import { useState } from "react";
import Link from "next/link";
import ImageComponent from "@/components/nestedComponents/imageComponent/ImageComponent";
import { ArrowCircleRightIcon, CloseIcon } from "@/components/nestedComponents/icons/Icons";

interface ModelPopupProps {
    model: model;
    closePopup: () => void;
}

export default function ModelPopup(props: ModelPopupProps) {
    const model = props.model;
    console.log(model);

    const [selectedVersion, setSelectedVersion] = useState<version>(props.model.versions[0]);

    function handleVersionChange(title: string) {
        const newVersion = model.versions.find((version) => {
            return version.title === title;
        });
        if (newVersion) setSelectedVersion(newVersion);
    }

    return (
        <div className={styles.bgLayer} onClick={props.closePopup}>
            <div
                className={styles.wrapper}
                role="dialog"
                aria-modal="true"
                aria-label={model.title}
                onClick={(e) => e.stopPropagation()}
            >
                {/* MODEL HEADING AND CLOSE BUTTON */}
                <div className={styles.topBar}>
                    <h3 className={styles.heading}>{model.title}</h3>
                    <button
                        type="button"
                        className={styles.closeBtn}
                        aria-label="Close model popup"
                        onClick={props.closePopup}
                    >
                        <CloseIcon size={20} />
                    </button>
                </div>

                <div className={styles.scrollContent}>
                    {/* VERSIONS */}
                    {!model.versions?.length && (
                        <p className={styles.emptyText}>No versions of this model added yet</p>
                    )}

                    {model.versions && model.versions.length > 1 && (
                        <div className={styles.versionWrapper}>
                            <h4 className={styles.sectionLabel}>Version</h4>

                            {/* SELECT */}
                            <select
                                className={styles.versionSelect}
                                value={selectedVersion.title ?? ""}
                                onChange={(e) => {
                                    handleVersionChange(e.target.value);
                                }}
                            >
                                <option value="" disabled>
                                    Select version
                                </option>
                                {props.model.versions.map((version) => (
                                    <option key={version.id} value={version.title}>
                                        {version.title}
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}

                    {/* FUEL BEDS */}
                    {selectedVersion &&
                        (selectedVersion.fuelbeds?.length ? (
                            <div className={styles.fuelbedsSection}>
                                <h4 className={styles.sectionLabel}>Fuelbeds</h4>

                                <div className={styles.fuelbedsWrapper}>
                                    {selectedVersion.fuelbeds.map((fuelbed) =>
                                        fuelbed.guide ? (
                                            <Link
                                                key={fuelbed.id}
                                                href={{
                                                    pathname: `/guide/${fuelbed.guide.documentId}`,
                                                    query: {
                                                        modelTitle: model.title,
                                                        ...(model.versions.length > 1 && {
                                                            versionTitle: selectedVersion.title,
                                                        }),
                                                        fuelbed: fuelbed.fuelbed?.title ?? "",
                                                    },
                                                }}
                                                className={styles.fuelbedLink}
                                            >
                                                <div className={styles.fuelbedBtn}>
                                                    <h4 className={styles.fuelbedHeading}>
                                                        {fuelbed.fuelbed?.title}
                                                    </h4>
                                                    <div className={styles.imgWrapper}>
                                                        {fuelbed.fuelbed?.image && (
                                                            <ImageComponent
                                                                image={fuelbed.fuelbed.image}
                                                            />
                                                        )}
                                                    </div>
                                                    <div className={styles.seeGuideBtn}>
                                                        View guide
                                                        <ArrowCircleRightIcon size={20} />
                                                    </div>
                                                </div>
                                            </Link>
                                        ) : (
                                            <div
                                                key={fuelbed.id}
                                                className={styles.noGuideAddedBox}
                                            >
                                                <h4 className={styles.fuelbedHeading}>
                                                    {fuelbed.fuelbed?.title}
                                                </h4>
                                                <div className={styles.imgWrapper}>
                                                    {fuelbed.fuelbed?.image && (
                                                        <ImageComponent
                                                            image={fuelbed.fuelbed.image}
                                                        />
                                                    )}
                                                </div>
                                                <p>No guide added yet</p>
                                            </div>
                                        ),
                                    )}
                                </div>
                            </div>
                        ) : (
                            <p className={styles.emptyText}>No fuelbeds added to this version yet</p>
                        ))}
                </div>
            </div>
        </div>
    );
}
