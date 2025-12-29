import React, { useState } from "react";
import Signup from "./Signup";
import DataPage from "./DataPage";

function App() {
  const [page, setPage] = useState("signup");

  return page === "signup" ? (
    <Signup goToData={() => setPage("data")} />
  ) : (
    <DataPage goBack={() => setPage("signup")} />
  );
}

export default App;
