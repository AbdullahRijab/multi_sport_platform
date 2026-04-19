import React, { useState } from "react";

const Tabs = ({ tabs }) => {
    const [active, setActive] = useState(0);

    return (
        <div>
            {/* Tab buttons */}
            <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
                {tabs.map((tab, index) => (
                    <button
                        key={index}
                        onClick={() => setActive(index)}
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

            {/* Tab content */}
            <div>{tabs[active].content}</div>
        </div>
    );
};

export default Tabs;