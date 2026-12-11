import React from "react";
import { toast } from "sonner";

const Projects = () => {
  const handleWarning = () => toast.warning("This is a warning!");
  const handleInfo = () => toast.info("For your information!");
  const handleSuccess = () => toast.success("Wishing you success!");

  return (
    <div>
      <button onClick={() => toast.error("An error occured!")}>
        This is an Error!
      </button>

      <button onClick={handleWarning}>This is a Warning!</button>
      <button onClick={handleInfo}>This is an Information</button>
      <button onClick={handleSuccess}>This is a Success</button>
    </div>
  );
};

export default Projects;
