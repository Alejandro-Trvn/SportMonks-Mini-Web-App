import { useEffect, useState } from "react";
import { getVenue, getCountry, getLastMatches } from "../services/sportmonks";
import ScreenLoader from "../components/ScreenLoader";
import Card from "../components/Card";
import CardDetails from "../components/CardDetails";
import Button from "../components/Button";

export default function TeamDetail({ team, onBack }) {
    const [venue, setVenue] = useState(null);
    const [country, setCountry] = useState(null);
    const [matches, setMatches] = useState([]);
    const [loading, setLoading] = useState(true);
    const [err, setErr] = useState("");

    const headerCardConfig = {
        card: {
            borderRadius: 16,
            padding: 32,
            background: "rgba(255, 255, 255, 0.7)",
            border: "1px solid rgba(255, 255, 255, 0.4)",
            backdropFilter: "blur(10px)",
            boxShadow: "0 4px 16px rgba(0,0,0,0.08), 0 0 40px rgba(255,255,255,0.6) inset",
        },
        typography: {
            baseFontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        },
    };

    const sectionCardConfig = {
        card: {
            borderRadius: 16,
            padding: 32,
            background: "rgba(255, 255, 255, 0.7)",
            border: "1px solid rgba(255, 255, 255, 0.4)",
            backdropFilter: "blur(10px)",
            boxShadow: "0 4px 16px rgba(0,0,0,0.08), 0 0 40px rgba(255,255,255,0.6) inset",
        },
        typography: {
            baseFontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        },
    };

    const fixtureCardConfig = {
        glass: {
            background: "rgba(255, 255, 255, 0.52)",
            border: "1px solid rgba(255, 255, 255, 0.65)",
            backdropFilter: "blur(12px)",
            boxShadow: "0 2px 10px rgba(0, 0, 0, 0.05)",
            borderRadius: 10,
            padding: "16px 20px",
        },
        hover: {
            background: "rgba(255, 255, 255, 0.76)",
            borderColor: "rgba(50, 156, 104, 0.45)",
        },
        colors: {
            label: "#7a7a7a",
            value: "#222222",
            accent: "#2b8a5f",
        },
        typography: {
            baseFontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
            labelFontFamily: "'Montserrat', 'Segoe UI', sans-serif",
            valueFontFamily: "'Poppins', 'Segoe UI', sans-serif",
            labelSize: 11,
            valueSize: 14,
            labelWeight: 700,
            valueWeight: 600,
        },
    };

    const detailMetaConfig = {
        glass: {
            background: "rgba(255, 255, 255, 0.5)",
            border: "1px solid rgba(255, 255, 255, 0.6)",
            backdropFilter: "blur(10px)",
            borderRadius: 10,
            padding: "12px 16px",
        },
        colors: {
            label: "#999",
            value: "#1a1a1a",
        },
        typography: {
            baseFontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
            labelFontFamily: "'Montserrat', 'Segoe UI', sans-serif",
            valueFontFamily: "'Poppins', 'Segoe UI', sans-serif",
            labelSize: 11,
            valueSize: 16,
            labelWeight: 600,
            valueWeight: 600,
        },
    };

    useEffect(() => {
        if (!team) return;

        let alive = true;
        setLoading(true);
        setErr("");
        setVenue(null);
        setCountry(null);
        setMatches([]);

        Promise.all([
            getVenue(team.venue_id).then((r) => r?.data || null),
            getCountry(team.country_id).then((r) => r?.data || null),
            getLastMatches(team.id).then((r) => r?.data || []),
        ])
            .then(([v, c, m]) => {
                if (!alive) return;

                setVenue(v);
                setCountry(c);

                const arr = Array.isArray(m) ? m : [];
                arr.sort((a, b) => String(b.starting_at).localeCompare(String(a.starting_at)));
                setMatches(arr.slice(0, 5));
            })
            .catch((e) => alive && setErr(String(e?.message || e)))
            .finally(() => alive && setLoading(false));

        return () => {
            alive = false;
        };
    }, [team]);

    return (
        <div
            style={{
                maxWidth: 1400,
                margin: "0 auto",
                padding: "24px 40px 40px 40px",
            }}
        >
            <Button
                onClick={onBack}
                color="#1a1a1a"
                fontFamily="'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
                background="rgba(255, 255, 255, 0.7)"
                border="1px solid rgba(255, 255, 255, 0.4)"
                hoverBackground="rgba(255, 255, 255, 0.9)"
                hoverTransform="translateX(-4px)"
                style={{ marginBottom: 24 }}
            >
                ⬅ Volver
            </Button>

            <Card variant="container" config={headerCardConfig}>
                <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
                    <div
                        style={{
                            background: "linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.6) 100%)",
                            borderRadius: 16,
                            padding: 16,
                            boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                            border: "1px solid rgba(255, 255, 255, 0.5)",
                        }}
                    >
                        <img
                            src={team.image_path}
                            alt={team.name}
                            width={110}
                            height={110}
                            style={{ objectFit: "contain", display: "block" }}
                        />
                    </div>
                    <div style={{ flex: 1 }}>
                        <h2
                            style={{
                                margin: "0 0 16px 0",
                                fontSize: 32,
                                fontWeight: 700,
                                color: "#1a1a1a",
                            }}
                        >
                            {team.name}
                        </h2>

                        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                            <div style={{ flex: "1 1 200px" }}>
                                <CardDetails
                                    variant="meta"
                                    icon="🌍"
                                    title="País"
                                    value={country?.name || (loading ? "Cargando..." : "-")}
                                    config={detailMetaConfig}
                                />
                            </div>
                            <div style={{ flex: "1 1 200px" }}>
                                <CardDetails
                                    variant="meta"
                                    icon="🏟️"
                                    title="Estadio"
                                    value={venue?.name || (loading ? "Cargando..." : "-")}
                                    config={detailMetaConfig}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </Card>

            <div style={{ marginTop: 32 }}>
                <Card variant="container" config={sectionCardConfig}>
                    <h3
                        style={{
                            margin: "0 0 20px 0",
                            fontSize: 24,
                            fontWeight: 700,
                            color: "#1a1a1a",
                        }}
                    >
                        Últimos 5 partidos
                    </h3>

                    {loading && <ScreenLoader loading={true} message="Cargando detalles..." overlay={false} minHeight="200px" />}
                    {err && (
                        <div
                            style={{
                                background: "rgba(254, 238, 238, 0.8)",
                                border: "1px solid rgba(252, 204, 204, 0.6)",
                                backdropFilter: "blur(10px)",
                                WebkitBackdropFilter: "blur(10px)",
                                borderRadius: 12,
                                padding: 20,
                                color: "crimson",
                                boxShadow: "0 4px 16px rgba(220, 38, 38, 0.1)",
                                marginTop: 12,
                            }}
                        >
                            {err}
                        </div>
                    )}

                    {!loading && !err && (
                        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                            {matches.length === 0 ? (
                                <div
                                    style={{
                                        background: "rgba(255, 255, 255, 0.5)",
                                        padding: "16px 20px",
                                        borderRadius: 10,
                                        border: "1px solid rgba(255, 255, 255, 0.6)",
                                        textAlign: "center",
                                        color: "#666",
                                        fontSize: 14,
                                    }}
                                >
                                    No hay partidos disponibles en el rango.
                                </div>
                            ) : (
                                matches.map((fixture) => <CardDetails key={fixture.id} fixture={fixture} config={fixtureCardConfig} />)
                            )}
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
}
