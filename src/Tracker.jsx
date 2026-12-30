import { useState } from "react";

function Tracker() {
    const [apps, setApps] = useState(() => JSON.parse(localStorage.getItem("apps")) || []);

    function changeStatus(id, status) {
        const newApps = apps.map((a) => (a.id === id ? { ...a, status } : a));
        localStorage.setItem("apps", JSON.stringify(newApps));
        setApps(newApps);
    }

    return (
        <div className="container">
            <h1>My Applications</h1>
            {apps.length === 0 && <p>No applications yet</p>}
            {apps.map((a) => (
                <div className="card" key={a.id}>
                    <h2>{a.title}</h2>
                    <p>{a.company} · Resume: {a.resume}</p>
                    <select value={a.status} onChange={(e) => changeStatus(a.id, e.target.value)}>
                        <option>Applied</option>
                        <option>Interview</option>
                        <option>Selected</option>
                        <option>Rejected</option>
                    </select>
                </div>
            ))}
        </div>
    );
}

export default Tracker;