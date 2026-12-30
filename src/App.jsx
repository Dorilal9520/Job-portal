import { Link } from "react-router-dom";
import { useState } from "react";
import jobs from "./jobs";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [minSalary, setMinSalary] = useState(0);
  const [maxExp, setMaxExp] = useState(10);

  const filtered = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(search.toLowerCase()) &&
      (!remoteOnly || job.remote) &&
      job.salary >= minSalary &&
      job.experience <= maxExp
  );

  return (
    <div className="container">
      <h1>Job Portal</h1>

      <div className="filters">
        <input placeholder="Search job..." value={search} onChange={(e) => setSearch(e.target.value)} />

        <label>
          <input type="checkbox" checked={remoteOnly} onChange={(e) => setRemoteOnly(e.target.checked)} />
          Remote only
        </label>

        <select value={minSalary} onChange={(e) => setMinSalary(Number(e.target.value))}>
          <option value={0}>Any salary</option>
          <option value={4}>4+ LPA</option>
          <option value={6}>6+ LPA</option>
        </select>

        <select value={maxExp} onChange={(e) => setMaxExp(Number(e.target.value))}>
          <option value={10}>Any experience</option>
          <option value={0}>Fresher</option>
          <option value={1}>Up to 1 year</option>
        </select>
      </div>

      {filtered.length === 0 && <p>No jobs found</p>}

      {filtered.map((job) => (
        <div className="card" key={job.id}>
          <h2><Link to={`/job/${job.id}`}>{job.title}</Link></h2>
          <p>{job.company} · {job.location}</p>
          <p>₹{job.salary} LPA · {job.experience} yrs</p>
        </div>
      ))}
    </div>
  );
}

export default App;