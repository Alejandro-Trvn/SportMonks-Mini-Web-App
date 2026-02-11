import React from "react";

export default function Paginador({ 
    currentPage, 
    totalPages, 
    onPageChange,
    itemsPerPage = 9,
    totalItems = 0
}) {
    const pages = [];
    const maxPagesToShow = 5;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
    let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);
    
    if (endPage - startPage + 1 < maxPagesToShow) {
        startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
    }

    const startItem = (currentPage - 1) * itemsPerPage + 1;
    const endItem = Math.min(currentPage * itemsPerPage, totalItems);

    const buttonBaseStyle = {
        padding: "8px 12px",
        border: "1px solid rgba(255, 226, 141, 0.75)",
        borderRadius: 8,
        background: "rgba(255, 255, 255, 0.92)",
        color: "#123a28",
        backdropFilter: "blur(4px)",
        WebkitBackdropFilter: "blur(4px)",
        boxShadow: "0 2px 10px rgba(0, 0, 0, 0.16)",
        cursor: "pointer",
        fontSize: 14,
        fontWeight: 700,
        transition: "all 0.2s ease",
        minWidth: 40,
    };

    const buttonActiveStyle = {
        ...buttonBaseStyle,
        background: "linear-gradient(135deg, #f2b84f 0%, #d9982f 100%)",
        color: "#1f1b10",
        borderColor: "#f5cf84",
        boxShadow: "0 4px 14px rgba(217, 152, 47, 0.45)",
    };

    const buttonDisabledStyle = {
        ...buttonBaseStyle,
        color: "#7d866f",
        background: "rgba(255, 255, 255, 0.72)",
        borderColor: "rgba(255, 226, 141, 0.4)",
        opacity: 0.6,
        cursor: "not-allowed",
    };

    return (
        <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 24,
            padding: "16px 0 0 0",
            flexWrap: "wrap",
            gap: 16,
        }}>
            <div style={{ 
                fontSize: 14, 
                color: "#fff7dc",
                fontWeight: 700,
                textShadow: "0 2px 10px rgba(0, 0, 0, 0.45)",
            }}>
                Mostrando {startItem} - {endItem} de {totalItems} equipos
            </div>

            <div style={{
                display: "flex",
                gap: 8,
                alignItems: "center",
            }}>
                <button
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    style={currentPage === 1 ? buttonDisabledStyle : buttonBaseStyle}
                    onMouseEnter={(e) => {
                        if (currentPage !== 1) {
                            e.currentTarget.style.background = "rgba(255, 255, 255, 0.98)";
                            e.currentTarget.style.borderColor = "#f2c971";
                            e.currentTarget.style.transform = "translateY(-1px)";
                        }
                    }}
                    onMouseLeave={(e) => {
                        if (currentPage !== 1) {
                            e.currentTarget.style.background = "rgba(255, 255, 255, 0.92)";
                            e.currentTarget.style.borderColor = "rgba(255, 226, 141, 0.75)";
                            e.currentTarget.style.transform = "translateY(0)";
                        }
                    }}
                >
                    ← Anterior
                </button>

                {startPage > 1 && (
                    <>
                        <button
                            onClick={() => onPageChange(1)}
                            style={buttonBaseStyle}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = "rgba(255, 255, 255, 0.98)";
                                e.currentTarget.style.borderColor = "#f2c971";
                                e.currentTarget.style.transform = "translateY(-1px)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = "rgba(255, 255, 255, 0.92)";
                                e.currentTarget.style.borderColor = "rgba(255, 226, 141, 0.75)";
                                e.currentTarget.style.transform = "translateY(0)";
                            }}
                        >
                            1
                        </button>
                        {startPage > 2 && (
                            <span style={{ color: "#fff7dc", padding: "0 8px", textShadow: "0 2px 10px rgba(0, 0, 0, 0.45)" }}>...</span>
                        )}
                    </>
                )}

                {pages.map((page) => (
                    <button
                        key={page}
                        onClick={() => onPageChange(page)}
                        style={page === currentPage ? buttonActiveStyle : buttonBaseStyle}
                        onMouseEnter={(e) => {
                            if (page !== currentPage) {
                                e.currentTarget.style.background = "rgba(255, 255, 255, 0.98)";
                                e.currentTarget.style.borderColor = "#f2c971";
                                e.currentTarget.style.transform = "translateY(-1px)";
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (page !== currentPage) {
                                e.currentTarget.style.background = "rgba(255, 255, 255, 0.92)";
                                e.currentTarget.style.borderColor = "rgba(255, 226, 141, 0.75)";
                                e.currentTarget.style.transform = "translateY(0)";
                            }
                        }}
                    >
                        {page}
                    </button>
                ))}

                {endPage < totalPages && (
                    <>
                        {endPage < totalPages - 1 && (
                            <span style={{ color: "#fff7dc", padding: "0 8px", textShadow: "0 2px 10px rgba(0, 0, 0, 0.45)" }}>...</span>
                        )}
                        <button
                            onClick={() => onPageChange(totalPages)}
                            style={buttonBaseStyle}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = "rgba(255, 255, 255, 0.98)";
                                e.currentTarget.style.borderColor = "#f2c971";
                                e.currentTarget.style.transform = "translateY(-1px)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = "rgba(255, 255, 255, 0.92)";
                                e.currentTarget.style.borderColor = "rgba(255, 226, 141, 0.75)";
                                e.currentTarget.style.transform = "translateY(0)";
                            }}
                        >
                            {totalPages}
                        </button>
                    </>
                )}

                <button
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    style={currentPage === totalPages ? buttonDisabledStyle : buttonBaseStyle}
                    onMouseEnter={(e) => {
                        if (currentPage !== totalPages) {
                            e.currentTarget.style.background = "rgba(255, 255, 255, 0.98)";
                            e.currentTarget.style.borderColor = "#f2c971";
                            e.currentTarget.style.transform = "translateY(-1px)";
                        }
                    }}
                    onMouseLeave={(e) => {
                        if (currentPage !== totalPages) {
                            e.currentTarget.style.background = "rgba(255, 255, 255, 0.92)";
                            e.currentTarget.style.borderColor = "rgba(255, 226, 141, 0.75)";
                            e.currentTarget.style.transform = "translateY(0)";
                        }
                    }}
                >
                    Siguiente →
                </button>
            </div>
        </div>
    );
}
