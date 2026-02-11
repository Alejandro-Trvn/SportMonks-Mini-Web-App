import React from "react";

const defaultConfig = {
    glass: {
        background: "rgba(255, 255, 255, 0.5)",
        border: "1px solid rgba(255, 255, 255, 0.6)",
        backdropFilter: "blur(10px)",
        boxShadow: "none",
        borderRadius: 10,
        padding: "16px 20px",
    },
    hover: {
        background: "rgba(255, 255, 255, 0.7)",
        borderColor: "rgba(50, 156, 104, 0.4)",
    },
    colors: {
        label: "#999",
        value: "#1a1a1a",
        accent: "#329c68",
    },
    typography: {
        baseFontFamily: "inherit",
        labelFontFamily: "inherit",
        valueFontFamily: "inherit",
        labelSize: 11,
        valueSize: 14,
        labelWeight: 600,
        valueWeight: 600,
    },
};

export default function CardDetails({ fixture, variant = "fixture", title, value, icon, config = {} }) {
    const merged = {
        ...defaultConfig,
        glass: { ...defaultConfig.glass, ...(config.glass || {}) },
        hover: { ...defaultConfig.hover, ...(config.hover || {}) },
        colors: { ...defaultConfig.colors, ...(config.colors || {}) },
        typography: { ...defaultConfig.typography, ...(config.typography || {}) },
    };

    const formatDate = (rawValue) => {
        if (!rawValue) return "-";
        return String(rawValue).replace("T", " ").slice(0, 16);
    };

    const formatScore = (fx) => fx?.result_info || "Sin marcador";

    if (variant === "meta") {
        return (
            <div
                style={{
                    background: merged.glass.background,
                    padding: merged.glass.padding,
                    borderRadius: merged.glass.borderRadius,
                    border: merged.glass.border,
                    backdropFilter: merged.glass.backdropFilter,
                    WebkitBackdropFilter: merged.glass.backdropFilter,
                    boxShadow: merged.glass.boxShadow,
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    fontFamily: merged.typography.baseFontFamily,
                }}
            >
                <span style={{ fontSize: 20 }}>{icon}</span>
                <div style={{ flex: 1 }}>
                    <div
                        style={{
                            fontSize: merged.typography.labelSize,
                            color: merged.colors.label,
                            fontWeight: merged.typography.labelWeight,
                            textTransform: "uppercase",
                            marginBottom: 2,
                            fontFamily: merged.typography.labelFontFamily,
                        }}
                    >
                        {title}
                    </div>
                    <div
                        style={{
                            fontSize: merged.typography.valueSize,
                            fontWeight: merged.typography.valueWeight,
                            color: merged.colors.value,
                            fontFamily: merged.typography.valueFontFamily,
                        }}
                    >
                        {value || "-"}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div
            style={{
                background: merged.glass.background,
                padding: merged.glass.padding,
                borderRadius: merged.glass.borderRadius,
                border: merged.glass.border,
                backdropFilter: merged.glass.backdropFilter,
                WebkitBackdropFilter: merged.glass.backdropFilter,
                boxShadow: merged.glass.boxShadow,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                transition: "all 0.2s ease",
                cursor: "default",
                fontFamily: merged.typography.baseFontFamily,
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.background = merged.hover.background;
                e.currentTarget.style.borderColor = merged.hover.borderColor;
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.background = merged.glass.background;
                e.currentTarget.style.borderColor = merged.glass.border;
            }}
        >
            <div>
                <div
                    style={{
                        fontSize: merged.typography.labelSize,
                        color: merged.colors.label,
                        fontWeight: merged.typography.labelWeight,
                        textTransform: "uppercase",
                        marginBottom: 4,
                        fontFamily: merged.typography.labelFontFamily,
                    }}
                >
                    📅 Fecha
                </div>
                <div
                    style={{
                        fontSize: merged.typography.valueSize,
                        fontWeight: merged.typography.valueWeight,
                        color: merged.colors.value,
                        fontFamily: merged.typography.valueFontFamily,
                    }}
                >
                    {formatDate(fixture?.starting_at)}
                </div>
            </div>
            <div style={{ textAlign: "right" }}>
                <div
                    style={{
                        fontSize: merged.typography.labelSize,
                        color: merged.colors.label,
                        fontWeight: merged.typography.labelWeight,
                        textTransform: "uppercase",
                        marginBottom: 4,
                        fontFamily: merged.typography.labelFontFamily,
                    }}
                >
                    ⚽ Resultado
                </div>
                <div
                    style={{
                        fontSize: merged.typography.valueSize,
                        fontWeight: merged.typography.valueWeight,
                        color: merged.colors.accent,
                        fontFamily: merged.typography.valueFontFamily,
                    }}
                >
                    {formatScore(fixture)}
                </div>
            </div>
        </div>
    );
}
