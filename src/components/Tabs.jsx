import React, { useState } from "react";

// Generic tab component
const Tabs = ({ tabs }) => {

    // Track currently active tab
    const [active, setActive] = useState(0);

    return (
        <div>

            {/* ================= TAB BUTTONS ================= */}
            <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
                {tabs.map((tab, index) => (
                    <button
                        key={index}
                        onClick={() => setActive(index)} // Switch tab
                        style={{
                            padding: "8px 16px",
                            borderRadius: 8,
                            border: "none",
                            cursor: "pointer",
                            background: active === index ? "#111" : "#e5e7eb",
                            color: active === index ? "white" : "black"
                        }}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* ================= TAB CONTENT ================= */}
            <div>{tabs[active].content}</div>
        </div>
    );
};

export default Tabs;