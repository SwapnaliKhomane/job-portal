import { useContext } from "react";
import { JobContext } from "../context/JobContext";

const SavedJobs = () => {
  const { savedJobs } = useContext(JobContext);

  return (
    <div>
      <h2>Saved Jobs</h2>
      {savedJobs.length === 0 && <p>No saved jobs</p>}
      {savedJobs.map((job) => (
        <p key={job.id}>{job.title} - {job.company}</p>
      ))}
    </div>
  );
};

export default SavedJobs;
