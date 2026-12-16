import { checkpoint } from "@/types/types";
import styles from "./Checklist.module.scss";
import ContentWrapper from "@/components/wrapperComponents/ContentWrapper/ContentWrapper";
import BlockWrapper from "@/components/wrapperComponents/BlockWrapper/BlockWrapper";
import Link from "next/link";
import { ArrowLeftIcon, CheckIcon } from "@/components/nestedComponents/icons/Icons";

interface ChecklistProps {
    checklist: checkpoint[];
    closeChecklist: () => void;
}

export default function Checklist(props: ChecklistProps) {
    return (
        <BlockWrapper>
            <ContentWrapper>
                <section className={styles.wrapper}>
                    <button
                        type="button"
                        className={styles.backBtn}
                        onClick={() => props.closeChecklist()}
                    >
                        <ArrowLeftIcon size={16} />
                        Back to guide
                    </button>
                    <div className={styles.list}>
                        <h2 className={styles.heading}>Installation checklist</h2>
                        {props.checklist && props.checklist.length > 0 && (
                            <ul>
                                {props.checklist.map((checkpoint: checkpoint) => (
                                    <li key={checkpoint.id}>
                                        <button
                                            type="button"
                                            className={styles.checkpoint}
                                            onClick={(e) =>
                                                e.currentTarget.classList.toggle(styles.checked)
                                            }
                                        >
                                            <span className={styles.tickBox}>
                                                <CheckIcon size={16} strokeWidth={2} />
                                            </span>
                                            <span className={styles.text}>
                                                {checkpoint.checkpoint}
                                            </span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                    <Link href={"/"} className={styles.doneBtn}>
                        Done
                    </Link>
                </section>
            </ContentWrapper>
        </BlockWrapper>
    );
}
