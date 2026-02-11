// src/components/ScreenLoader.jsx
import React from "react";

const ScreenLoader = ({
	loading = true,
	message = "Cargando...",
	color = "#329c68", // verde
	overlay = true,
	minHeight = "400px",
	variant = "light", // "light" | "dark"
}) => {
	if (!loading) return null;

	const spinnerStyle = {
		display: "inline-block",
		width: "48px",
		height: "48px",
		border: "3px solid transparent",
		borderRadius: "50%",
		borderBottomColor: color,
		animation: "spin 1s linear infinite",
	};

	// Overlay full-screen
	if (overlay) {
		const overlayBg = variant === "dark" ? "rgba(0, 0, 0, 0.4)" : "#ffffff";
		const textColor = variant === "dark" ? "rgba(255, 255, 255, 0.9)" : "#166534";

		return (
			<>
				<style>{`
					@keyframes spin {
						0% { transform: rotate(0deg); }
						100% { transform: rotate(360deg); }
					}
				`}</style>
				<div style={{
					position: "fixed",
					top: 0,
					left: 0,
					right: 0,
					bottom: 0,
					zIndex: 100,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					background: overlayBg,
				}}>
					<div style={{ textAlign: "center" }}>
						<div
							style={spinnerStyle}
							aria-label="Cargando"
						/>
						{message && (
							<p style={{ 
								marginTop: "16px",
								color: textColor,
								fontSize: "14px",
								fontWeight: 500,
							}}>
								{message}
							</p>
						)}
					</div>
				</div>
			</>
		);
	}

	// Inline (dentro del layout)
	return (
		<>
			<style>{`
				@keyframes spin {
					0% { transform: rotate(0deg); }
					100% { transform: rotate(360deg); }
				}
			`}</style>
			<div style={{
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				minHeight: minHeight,
			}}>
				<div style={{ textAlign: "center" }}>
					<div
						style={spinnerStyle}
						aria-label="Cargando"
					/>
					{message && (
						<p style={{ 
							marginTop: "16px",
							color: "#166534",
							fontSize: "14px",
							fontWeight: 500,
						}}>
							{message}
						</p>
					)}
				</div>
			</div>
		</>
	);
};

export default ScreenLoader;
