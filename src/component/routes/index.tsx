import React from "react";
import { Route, Routes } from "react-router";
import Home from "../../modules/home";
import Register from "../../modules/register";

function Routing() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}

export default Routing;
