import { ToastContainer } from "react-toastify";
import "./App.css";
import Button from "./component/button";
import Home from "./modules/home";
import Register from "./modules/register";
import { TEST } from "./utils";
import { BrowserRouter, Route, Routes } from "react-router";
import Header from "./component/header";
import Routing from "./component/routes";

function App() {
  console.log(TEST);
  const varr = "sdfdfgff";
  return (
    <>
      {/* <BrowserRouter> */}
        {/* <Header /> */}
        <Routing />
        {/* <Home prop1={varr} isTrue={false} hobby={["reading"]} /> */}
        {/* <Button buttonText={"From app"} buttonColor={"pink"} /> */}
        {/* <Register /> */}
      {/* </BrowserRouter> */}
      <ToastContainer />
    </>
  );
}

export default App;
