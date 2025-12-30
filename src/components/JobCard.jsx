import { useContext } from "react";
import { JobContext } from "../context/JobContext";

const JobCard = ({ job }) => {
  const { saveJob } = useContext(JobContext);

  return (
    <div style={{ border: "1px solid #ccc", padding: "15px", margin: "10px" }}>
      <h3>{job.title}</h3>
      <p>{job.company}</p>
      <p>{job.location}</p>
      <p>{job.salary}</p>
      <button onClick={() => saveJob(job)}>Save Job</button>
    </div>
  );
};

export default JobCard;
