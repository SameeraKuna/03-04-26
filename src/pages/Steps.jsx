import {Routes, Route, Link } from "react-router-dom";

import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";
import Step4 from "./Step4";

function Steps() {
  return (
    <>
    <Routes>
      <Route path="/" element={<h1>Welcome to Home Page</h1>} />
      <Route path="/Step1" element={<Step1 />}>
        <Route index element={<Navigate to="Step2" />} />
         <Route index element={<Navigate to="Step3" />} />
          <Route index element={<Navigate to="Step4" />} />
      </Route>
      <Route path="*" element={<h1>404 Not Found</h1>} />
    </Routes>
    </>
  );
}

export default Steps;