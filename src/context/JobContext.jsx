import { createContext, useState } from "react";
import jobsData from "../data/jobs";

export const JobContext = createContext();

const JobProvider = ({ children }) => {
  const [jobs] = useState(jobsData);
  const [savedJobs, setSavedJobs] = useState([]);

  const saveJob = (job) => {
    if (!savedJobs.find((j) => j.id === job.id)) {
      setSavedJobs([...savedJobs, job]);
    }
  };

  return (
    <JobContext.Provider value={{ jobs, savedJobs, saveJob }}>
      {children}
    </JobContext.Provider>
  );
};

export default JobProvider;
