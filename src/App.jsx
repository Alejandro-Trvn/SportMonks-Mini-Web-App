import { useState } from "react";
import Teams from "./pages/Teams";
import TeamDetail from "./pages/TeamDetail";

export default function App() {
  const [selectedTeam, setSelectedTeam] = useState(null);

  return (
    <div style={{ 
      minHeight: "100vh",
      backgroundColor: "#2f7f39",
      backgroundImage:
        "radial-gradient(circle at 25% 25%, rgba(255,255,255,0.08) 0 2px, transparent 3px), radial-gradient(circle at 75% 75%, rgba(255,255,255,0.06) 0 2px, transparent 3px), repeating-linear-gradient(115deg, rgba(255,255,255,0.06) 0 2px, rgba(255,255,255,0) 2px 10px), linear-gradient(180deg, #3fa24b 0%, #2f7f39 55%, #276c31 100%)",
      backgroundSize: "28px 28px, 32px 32px, 14px 14px, cover",
      paddingBottom: 40
    }}>
      {/* TÃ­tulo principal */}
      <div style={{
        background: "transparent",
        padding: "16px 40px",
        marginBottom: 0,
        boxShadow: "none"
      }}>
        <h1 className="app-title">
          <span className="app-title-icon">⚽</span>
          <span className="app-title-text">SportMonks App</span>
        </h1>
        <div className="app-title-accent" aria-hidden="true" />
      </div>

      {!selectedTeam ? (
        <Teams onSelect={setSelectedTeam} />
      ) : (
        <TeamDetail team={selectedTeam} onBack={() => setSelectedTeam(null)} />
      )}
    </div>
  );
}

