import { useEffect, useState } from "react";
import { getTeams, getCountry, getVenue } from "../services/sportmonks";
import ScreenLoader from "../components/ScreenLoader";
import Paginador from "../components/Paginador";
import Card from "../components/Card";

export default function Teams({ onSelect }) {
    const [teams, setTeams] = useState([]);
    const [loading, setLoading] = useState(true);
    const [err, setErr] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 9;
    const teamCardConfig = {
        card: {
            borderRadius: 18,
            background: "rgba(255, 255, 255, 0.72)",
            border: "1px solid rgba(255, 255, 255, 0.45)",
            borderColor: "rgba(255, 255, 255, 0.45)",
            backdropFilter: "blur(12px)",
            boxShadow: "0 6px 18px rgba(0,0,0,0.08), 0 0 44px rgba(255,255,255,0.62) inset",
        },
        hover: {
            transform: "translateY(-6px) scale(1.02)",
            background: "rgba(255, 255, 255, 0.86)",
            borderColor: "rgba(50, 156, 104, 0.62)",
            boxShadow: "0 14px 34px rgba(50,156,104,0.2), 0 0 62px rgba(255,255,255,0.84) inset",
        },
        colors: {
            title: "#151515",
            muted: "#585858",
            label: "#7c7c7c",
            value: "#1d1d1d",
        },
        badge: {
            background: "rgba(50, 156, 104, 0.13)",
        },
        typography: {
            baseFontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
            titleFontFamily: "'Montserrat', 'Segoe UI', sans-serif",
            labelFontFamily: "'Montserrat', 'Segoe UI', sans-serif",
            valueFontFamily: "'Poppins', 'Segoe UI', sans-serif",
            titleSize: 19,
            textSize: 14,
            labelSize: 11,
            badgeSize: 13,
        },
        imageBox: {
            borderRadius: 14,
            imageRadius: 10,
        },
        infoItem: {
            borderRadius: 11,
            background: "rgba(255, 255, 255, 0.52)",
        },
    };

    useEffect(() => {
        setLoading(true);
        setErr("");
        getTeams()
            .then(async (res) => {
                const teamsData = res?.data || [];

                const teamsWithDetails = await Promise.all(
                    teamsData.map(async (team) => {
                        try {
                            const [countryRes, venueRes] = await Promise.all([
                                team.country_id ? getCountry(team.country_id).catch(() => null) : Promise.resolve(null),
                                team.venue_id ? getVenue(team.venue_id).catch(() => null) : Promise.resolve(null),
                            ]);

                            return {
                                ...team,
                                country: countryRes?.data || null,
                                venue: venueRes?.data || null,
                            };
                        } catch (e) {
                            return team;
                        }
                    })
                );

                setTeams(teamsWithDetails);
            })
            .catch((e) => setErr(String(e?.message || e)))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <ScreenLoader loading={true} message="Cargando equipos..." />;
    if (err)
        return (
            <div
                style={{
                    maxWidth: 1400,
                    margin: "0 auto",
                    padding: "24px 40px 40px 40px",
                }}
            >
                <div
                    style={{
                        background: "rgba(254, 238, 238, 0.8)",
                        border: "1px solid rgba(252, 204, 204, 0.6)",
                        backdropFilter: "blur(10px)",
                        WebkitBackdropFilter: "blur(10px)",
                        borderRadius: 12,
                        padding: 24,
                        color: "crimson",
                        boxShadow: "0 4px 16px rgba(220, 38, 38, 0.1)",
                    }}
                >
                    {err}
                </div>
            </div>
        );

    const totalPages = Math.ceil(teams.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentTeams = teams.slice(startIndex, endIndex);

    const handlePageChange = (page) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <div
            style={{
                maxWidth: 1400,
                margin: "0 auto",
                padding: "24px 40px 20px 40px",
            }}
        >
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: 24,
                }}
            >
                {currentTeams.map((team) => (
                    <Card key={team.id} team={team} onSelect={onSelect} config={teamCardConfig} />
                ))}
            </div>

            <Paginador
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                itemsPerPage={itemsPerPage}
                totalItems={teams.length}
            />
        </div>
    );
}
