"use client";

import IconComponent from "@/components/nestedComponents/iconComponent/IconComponent";
import styles from "./Header.module.scss";
import Link from "next/link";
import { useState } from "react";
import { ContactDetails } from "@/types/types";
import { ChevronDownIcon, ShareIcon } from "@/components/nestedComponents/icons/Icons";

interface HeaderProps {
    hasGetAppBtn?: boolean;
    contactDetails?: ContactDetails;
}

export default function Header(props: HeaderProps) {
    const [popupIsShown, setPopupIsShown] = useState<boolean>(false);
    const [contactPopupIsShown, setContactPopupIsShown] = useState<boolean>(false);

    const hasContactDetails =
        props.contactDetails && (props.contactDetails.phoneNumber || props.contactDetails.email);

    function closePopups() {
        setPopupIsShown(false);
        setContactPopupIsShown(false);
    }

    return (
        <div
            className={`${styles.headerBar} ${contactPopupIsShown || popupIsShown ? styles.popupIsOpen : ""}`}
        >
            <header className={styles.header}>
                {/* SUPPORT BUTTON */}
                <div className={styles.left}>
                    {hasContactDetails && (
                        <button
                            type="button"
                            className={styles.textBtn}
                            aria-expanded={contactPopupIsShown}
                            onClick={() => {
                                setContactPopupIsShown((prev) => !prev);
                                setPopupIsShown(false);
                            }}
                        >
                            Support
                            <span
                                className={`${styles.chevron} ${contactPopupIsShown ? styles.isOpen : ""}`}
                            >
                                <ChevronDownIcon size={14} />
                            </span>
                        </button>
                    )}
                </div>

                {/* LOGO */}
                <Link href={"/"} className={styles.logoLink}>
                    <IconComponent
                        src="/icons/escea_logo_orange.svg"
                        alt="Escea"
                        width={108}
                        height={20}
                        unoptimized
                    />
                </Link>

                {/* GET APP BUTTON */}
                <div className={styles.right}>
                    {props.hasGetAppBtn && (
                        <button
                            type="button"
                            className={`${styles.textBtn} ${styles.appBtn}`}
                            aria-expanded={popupIsShown}
                            onClick={() => {
                                setPopupIsShown((prev) => !prev);
                                setContactPopupIsShown(false);
                            }}
                        >
                            Get app
                        </button>
                    )}
                </div>

                {/* BG LAYER */}
                {(contactPopupIsShown || popupIsShown) && (
                    <div className={styles.bgLayer} onClick={closePopups}></div>
                )}

                {/* CONTACT POPUP */}
                {hasContactDetails && (
                    <div
                        role="dialog"
                        aria-label="Technical support"
                        className={`${styles.popup} ${styles.contactPopup} ${contactPopupIsShown ? styles.isShown : ""}`}
                    >
                        <h2 className={styles.popupHeading}>Technical support</h2>
                        <div className={styles.rows}>
                            {props.contactDetails?.phoneNumber && (
                                <div className={styles.contactRow}>
                                    <span className={styles.label}>Phone</span>
                                    <a
                                        href={`tel:${props.contactDetails.phoneNumber.replace(/[^\d+]/g, "")}`}
                                    >
                                        {props.contactDetails.phoneNumber}
                                    </a>
                                </div>
                            )}
                            {props.contactDetails?.email && (
                                <div className={styles.contactRow}>
                                    <span className={styles.label}>Email</span>
                                    <a href={`mailto:${props.contactDetails.email}`}>
                                        {props.contactDetails.email}
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* GET AS APP POPUP */}
                {props.hasGetAppBtn && (
                    <div
                        role="dialog"
                        aria-label="Get as an app"
                        className={`${styles.popup} ${styles.appPopup} ${popupIsShown ? styles.isShown : ""}`}
                    >
                        <h2 className={styles.popupHeading}>Get as an app</h2>
                        <ol className={styles.steps}>
                            <li>
                                <span>
                                    While on this page, tap the{" "}
                                    <span className={`${styles.chip} ${styles.iconChip}`}>
                                        <ShareIcon size={16} />
                                    </span>{" "}
                                    icon in your browser
                                </span>
                            </li>
                            <li>
                                <span>
                                    Tap <span className={styles.chip}>Add to Home Screen</span>
                                </span>
                            </li>
                            <li>
                                <span>
                                    Confirm by tapping <span className={styles.chip}>Add</span>
                                </span>
                            </li>
                            <li>
                                <span>Find the app on your phone&apos;s home screen</span>
                            </li>
                        </ol>
                        <p className={styles.infoText}>
                            Guides you have already downloaded will need to be downloaded again in
                            the app.
                        </p>
                    </div>
                )}
            </header>
        </div>
    );
}
