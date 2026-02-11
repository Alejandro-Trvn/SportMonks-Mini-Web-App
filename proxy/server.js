import "dotenv/config";
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const TOKEN = process.env.SPORTMONKS_TOKEN;

// Base URLs
const FOOTBALL_BASE = "https://api.sportmonks.com/v3/football";
const CORE_BASE = "https://api.sportmonks.com/v3/core";

if (!TOKEN) {
    console.error("Falta SPORTMONKS_TOKEN en proxy/.env");
}

// Helper fetch Football
async function smFootball(path, params = {}) {
    const url = new URL(FOOTBALL_BASE + path);

    Object.entries(params).forEach(([k, v]) => {
        if (v !== undefined && v !== null && v !== "") url.searchParams.set(k, v);
    });

    url.searchParams.set("api_token", TOKEN);

    const r = await fetch(url.toString(), { headers: { Accept: "application/json" } });
    const data = await r.json();
    return { status: r.status, data };
}

// Helper fetch Core
async function smCore(path, params = {}) {
    const url = new URL(CORE_BASE + path);

    Object.entries(params).forEach(([k, v]) => {
        if (v !== undefined && v !== null && v !== "") url.searchParams.set(k, v);
    });

    url.searchParams.set("api_token", TOKEN);

    const r = await fetch(url.toString(), { headers: { Accept: "application/json" } });
    const data = await r.json();
    return { status: r.status, data };
}

// ✅ TEAMS
app.get("/api/teams", async (req, res) => {
    const { status, data } = await smFootball("/teams");
    res.status(status).json(data);
});

// ✅ VENUES
app.get("/api/venues/:id", async (req, res) => {
    const { status, data } = await smFootball(`/venues/${req.params.id}`);
    res.status(status).json(data);
});

// ✅ COUNTRIES (core)
app.get("/api/countries/:id", async (req, res) => {
    const { status, data } = await smCore(`/countries/${req.params.id}`);
    res.status(status).json(data);
});

// ✅ LAST 5 MATCHES by Team (fixtures between)
app.get("/api/teams/:id/last-matches", async (req, res) => {
    const teamId = req.params.id;

    // rango: últimos 365 días hasta hoy
    const today = new Date();
    const endDate = today.toISOString().slice(0, 10);

    const start = new Date();
    start.setDate(start.getDate() - 365);
    const startDate = start.toISOString().slice(0, 10);

    // Endpoint: /fixtures/between/:startDate/:endDate/:teamId
    const { status, data } = await smFootball(
        `/fixtures/between/${startDate}/${endDate}/${teamId}`
    );

    res.status(status).json(data);
});

app.listen(3001, () => console.log("✅ Proxy SportMonks listo en http://localhost:3001"));
