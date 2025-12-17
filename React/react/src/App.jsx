import React, { createContext, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Myprofile from "./components/Myprofile";
import Users from "./components/Users";
import FileUpload from "./FileUPload/FileUpload";

export const store = createContext();

const App = () => {
  const [token, setToken] = useState(null);

  return (
    <store.Provider value={[token, setToken]}>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/navbar" element={<Navbar />} />
        <Route path="/login" element={<Login />} />
        <Route path="/myprofile" element={<Myprofile />} />
        <Route path="/users" element={<Users />} />
      </Routes>
    </store.Provider>
    // <FileUpload />
  );
};

export default App;
