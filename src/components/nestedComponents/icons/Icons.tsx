// Line icons from the escea.com style mockup. They draw in the current text colour,
// and live inside the page's HTML, so they also work offline without precaching.

interface IconProps {
    size?: number;
    strokeWidth?: number;
    className?: string;
}

function Svg(props: IconProps & { children: React.ReactNode }) {
    return (
        <svg
            width={props.size ?? 24}
            height={props.size ?? 24}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={props.strokeWidth ?? 1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={props.className}
        >
            {props.children}
        </svg>
    );
}

export const ChevronDownIcon = (p: IconProps) => (
    <Svg {...p}>
        <path d="M6 9l6 6 6-6" />
    </Svg>
);

export const ChevronLeftIcon = (p: IconProps) => (
    <Svg {...p}>
        <path d="M15 6l-6 6 6 6" />
    </Svg>
);

export const ChevronRightIcon = (p: IconProps) => (
    <Svg {...p}>
        <path d="M9 6l6 6-6 6" />
    </Svg>
);

export const ArrowCircleRightIcon = (p: IconProps) => (
    <Svg {...p}>
        <circle cx="12" cy="12" r="10.25" />
        <path d="M8 12h8M13 9l3 3-3 3" />
    </Svg>
);

export const ArrowCircleLeftIcon = (p: IconProps) => (
    <Svg {...p}>
        <circle cx="12" cy="12" r="10.25" />
        <path d="M16 12H8M11 9l-3 3 3 3" />
    </Svg>
);

export const ArrowLeftIcon = (p: IconProps) => (
    <Svg {...p}>
        <path d="M19 12H5M11 6l-6 6 6 6" />
    </Svg>
);

export const CloseIcon = (p: IconProps) => (
    <Svg {...p}>
        <path d="M6 6l12 12M18 6L6 18" />
    </Svg>
);

export const InfoIcon = (p: IconProps) => (
    <Svg {...p}>
        <circle cx="12" cy="12" r="9.5" />
        <path d="M12 11v5.5M12 7.75v.5" />
    </Svg>
);

export const DownloadIcon = (p: IconProps) => (
    <Svg {...p}>
        <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
    </Svg>
);

export const DownloadDoneIcon = (p: IconProps) => (
    <Svg {...p}>
        <path d="M6 11.5l4 4 8-8.5M5 20h14" />
    </Svg>
);

export const HomeIcon = (p: IconProps) => (
    <Svg {...p}>
        <path d="M4 10.5L12 4l8 6.5V20h-5.5v-6h-5v6H4z" />
    </Svg>
);

export const LogSearchIcon = (p: IconProps) => (
    <Svg {...p}>
        <path d="M3.5 6.5h13M3.5 11.5h8M3.5 16.5h6" />
        <circle cx="16.5" cy="15" r="3.5" />
        <path d="M19 17.5l2.5 2.5" />
    </Svg>
);

export const ShareIcon = (p: IconProps) => (
    <Svg {...p}>
        <path d="M12 3v12M8 7l4-4 4 4M6 11v9h12v-9" />
    </Svg>
);

export const CheckIcon = (p: IconProps) => (
    <Svg {...p}>
        <path d="M5 12.5l4.5 4.5L19 7.5" />
    </Svg>
);
