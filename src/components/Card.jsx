import React from "react";

const defaultConfig = {
    card: {
        border: "1px solid rgba(255, 255, 255, 0.4)",
        borderColor: "rgba(255, 255, 255, 0.4)",
        borderRadius: 16,
        padding: 28,
        background: "rgba(255, 255, 255, 0.7)",
        backdropFilter: "blur(10px)",
        boxShadow: "0 4px 16px rgba(0,0,0,0.08), 0 0 40px rgba(255,255,255,0.6) inset",
    },
    hover: {
        transform: "translateY(-6px) scale(1.02)",
        boxShadow: "0 12px 32px rgba(50,156,104,0.2), 0 0 60px rgba(255,255,255,0.8) inset",
        borderColor: "rgba(50, 156, 104, 0.6)",
        background: "rgba(255, 255, 255, 0.85)",
    },
    section: {
        topBorder: "1px solid rgba(0, 0, 0, 0.06)",
    },
    badge: {
        background: "rgba(50, 156, 104, 0.1)",
    },
    colors: {
        title: "#1a1a1a",
        muted: "#666",
        label: "#999",
        value: "#1a1a1a",
    },
    typography: {
        baseFontFamily: "inherit",
        titleFontFamily: "inherit",
        labelFontFamily: "inherit",
        valueFontFamily: "inherit",
        titleSize: 18,
        textSize: 14,
        labelSize: 11,
        badgeSize: 13,
    },
    imageBox: {
        background: "linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.6) 100%)",
        border: "1px solid rgba(255, 255, 255, 0.5)",
        borderRadius: 12,
        padding: 8,
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        imageRadius: 8,
    },
    infoItem: {
        background: "rgba(255, 255, 255, 0.5)",
        border: "1px solid rgba(255, 255, 255, 0.6)",
        borderRadius: 10,
        padding: "10px 14px",
    },
};

export default function Card({ team, onSelect, config = {}, variant = "team", children }) {
    const merged = {
        ...defaultConfig,
        card: { ...defaultConfig.card, ...(config.card || {}) },
        hover: { ...defaultConfig.hover, ...(config.hover || {}) },
        section: { ...defaultConfig.section, ...(config.section || {}) },
        badge: { ...defaultConfig.badge, ...(config.badge || {}) },
        colors: { ...defaultConfig.colors, ...(config.colors || {}) },
        typography: { ...defaultConfig.typography, ...(config.typography || {}) },
        imageBox: { ...defaultConfig.imageBox, ...(config.imageBox || {}) },
        infoItem: { ...defaultConfig.infoItem, ...(config.infoItem || {}) },
    };

    if (variant === "container") {
        return (
            <div
                style={{
                    border: merged.card.border,
                    borderRadius: merged.card.borderRadius,
                    padding: merged.card.padding,
                    background: merged.card.background,
                    backdropFilter: merged.card.backdropFilter,
                    WebkitBackdropFilter: merged.card.backdropFilter,
                    boxShadow: merged.card.boxShadow,
                    fontFamily: merged.typography.baseFontFamily,
                }}
            >
                {children}
            </div>
        );
    }

    return (
        <button
            onClick={() => onSelect?.(team)}
            style={{
                border: merged.card.border,
                borderRadius: merged.card.borderRadius,
                padding: merged.card.padding,
                textAlign: "left",
                background: merged.card.background,
                backdropFilter: merged.card.backdropFilter,
                WebkitBackdropFilter: merged.card.backdropFilter,
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                gap: 20,
                alignItems: "flex-start",
                transition: "all 0.3s ease",
                boxShadow: merged.card.boxShadow,
                fontFamily: merged.typography.baseFontFamily,
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = merged.hover.transform;
                e.currentTarget.style.boxShadow = merged.hover.boxShadow;
                e.currentTarget.style.borderColor = merged.hover.borderColor;
                e.currentTarget.style.background = merged.hover.background;
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0) scale(1)";
                e.currentTarget.style.boxShadow = merged.card.boxShadow;
                e.currentTarget.style.borderColor = merged.card.borderColor;
                e.currentTarget.style.background = merged.card.background;
            }}
        >
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    width: "100%",
                }}
            >
                <div
                    style={{
                        background: merged.imageBox.background,
                        borderRadius: merged.imageBox.borderRadius,
                        padding: merged.imageBox.padding,
                        boxShadow: merged.imageBox.boxShadow,
                        border: merged.imageBox.border,
                    }}
                >
                    <img
                        src={team.image_path}
                        alt={team.name}
                        width={72}
                        height={72}
                        style={{
                            objectFit: "contain",
                            borderRadius: merged.imageBox.imageRadius,
                        }}
                    />
                </div>
                <div style={{ flex: 1 }}>
                    <div
                        style={{
                            fontWeight: 700,
                            fontSize: merged.typography.titleSize,
                            color: merged.colors.title,
                            marginBottom: 6,
                            lineHeight: 1.3,
                            fontFamily: merged.typography.titleFontFamily,
                        }}
                    >
                        {team.name}
                    </div>
                    <div
                        style={{
                            fontSize: merged.typography.badgeSize,
                            color: merged.colors.muted,
                            fontWeight: 500,
                            background: merged.badge.background,
                            padding: "4px 10px",
                            borderRadius: 6,
                            display: "inline-block",
                            fontFamily: merged.typography.valueFontFamily,
                        }}
                    >
                        ID: {team.id}
                    </div>
                </div>
            </div>

            <div
                style={{
                    width: "100%",
                    borderTop: merged.section.topBorder,
                    paddingTop: 16,
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                }}
            >
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        background: merged.infoItem.background,
                        padding: merged.infoItem.padding,
                        borderRadius: merged.infoItem.borderRadius,
                        border: merged.infoItem.border,
                    }}
                >
                    <span style={{ fontSize: 20 }}>🌍</span>
                    <div style={{ flex: 1 }}>
                        <div
                            style={{
                                fontSize: merged.typography.labelSize,
                                color: merged.colors.label,
                                fontWeight: 600,
                                textTransform: "uppercase",
                                letterSpacing: "0.5px",
                                marginBottom: 2,
                                fontFamily: merged.typography.labelFontFamily,
                            }}
                        >
                            Pais
                        </div>
                        <div
                            style={{
                                fontSize: merged.typography.textSize,
                                color: merged.colors.value,
                                fontWeight: 600,
                                fontFamily: merged.typography.valueFontFamily,
                            }}
                        >
                            {team.country?.name || "No disponible"}
                        </div>
                    </div>
                </div>

                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        background: merged.infoItem.background,
                        padding: merged.infoItem.padding,
                        borderRadius: merged.infoItem.borderRadius,
                        border: merged.infoItem.border,
                    }}
                >
                    <span style={{ fontSize: 20 }}>🏟️</span>
                    <div style={{ flex: 1 }}>
                        <div
                            style={{
                                fontSize: merged.typography.labelSize,
                                color: merged.colors.label,
                                fontWeight: 600,
                                textTransform: "uppercase",
                                letterSpacing: "0.5px",
                                marginBottom: 2,
                                fontFamily: merged.typography.labelFontFamily,
                            }}
                        >
                            Estadio
                        </div>
                        <div
                            style={{
                                fontSize: merged.typography.textSize,
                                color: merged.colors.value,
                                fontWeight: 600,
                                fontFamily: merged.typography.valueFontFamily,
                            }}
                        >
                            {team.venue?.name || "No disponible"}
                        </div>
                    </div>
                </div>
            </div>
        </button>
    );
}
