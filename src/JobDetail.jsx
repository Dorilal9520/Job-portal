import { useState } from "react";
import { useParams } from "react-router-dom";
import jobs from "./jobs";

function JobDetail() {
    const { id } = useParams();
    const job = jobs.find((j) => j.id === Number(id));
    const [open, setOpen] = useState(false);
    const [apps, setApps] = useState(() => JSON.parse(localStorage.getItem("apps")) || []);

    if (!job) return <p className="container">Job not found</p>;
    const applied = apps.some((a) => a.id === job.id);

    function handleSubmit(e) {
        e.preventDefault();
        const data = new FormData(e.target);
        const newApps = [...apps, { id: job.id, title: job.title, company: job.company, name: data.get("name"), resume: data.get("resume").name, status: "Applied" }];
        localStorage.setItem("apps", JSON.stringify(newApps));
        setApps(newApps);
        setOpen(false);
    }

    return (
        <div className="container card">
            <h1>{job.title}</h1>
            <p>{job.company} · {job.location}</p>
            <p>Salary: ₹{job.salary} LPA · Experience: {job.experience} yrs</p>
            <button disabled={applied} onClick={() => setOpen(true)}>{applied ? "Applied" : "Apply Now"}</button>

            {open && (
                <div className="overlay">
                    <form className="modal" onSubmit={handleSubmit}>
                        <h2>Apply for {job.title}</h2>
                        <input name="name" placeholder="Your name" required />
                        <input name="email" type="email" placeholder="Email" required />
                        <input name="resume" type="file" accept=".pdf,.doc,.docx" required />
                        <button type="submit">Submit</button>
                        <button type="button" onClick={() => setOpen(false)}>Cancel</button>
                    </form>
                </div>
            )}
        </div>
    );
}

export default JobDetail;