import { useState } from "react";

const defaultStyle = {
    padding: "12px 24px",
    background: "rgba(255, 255, 255, 0.7)",
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    border: "1px solid rgba(255, 255, 255, 0.4)",
    borderRadius: 12,
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 600,
    transition: "all 0.2s ease",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    transform: "translateX(0)",
};

export default function Button({
    children,
    onClick,
    color = "#1a1a1a",
    fontFamily = "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    background = "rgba(255, 255, 255, 0.7)",
    border = "1px solid rgba(255, 255, 255, 0.4)",
    hoverBackground = "rgba(255, 255, 255, 0.9)",
    hoverBorderColor,
    hoverTransform = "translateX(-4px)",
    style = {},
}) {
    const [hover, setHover] = useState(false);

    return (
        <button
            onClick={onClick}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            style={{
                ...defaultStyle,
                color,
                fontFamily,
                background,
                border,
                ...(hover
                    ? {
                          background: hoverBackground,
                          borderColor: hoverBorderColor,
                          transform: hoverTransform,
                      }
                    : null),
                ...style,
            }}
        >
            {children}
        </button>
    );
}
