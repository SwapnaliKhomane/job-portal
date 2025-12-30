import { useContext, useState } from "react";
import { JobContext } from "../context/JobContext";
import JobCard from "../components/JobCard";
import SearchFilter from "../components/SearchFilter";

const Home = () => {
  const { jobs } = useContext(JobContext);
  const [search, setSearch] = useState("");

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <SearchFilter search={search} setSearch={setSearch} />
      {filteredJobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
};

export default Home;
