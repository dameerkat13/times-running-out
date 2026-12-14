type IconProps = { glyph: string; label?: string };

export function NerdIcon({ glyph, label }: IconProps) {
    return (
        <span
            className="nf"
            role={label ? "img" : undefined}
            aria-label={label}
            aria-hidden={label ? undefined : true}
        >
            {glyph}
        </span>
    );
}