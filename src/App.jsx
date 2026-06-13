import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import React from "react";
import ReactDOM from "react-dom/client";
import { useState } from "react";
import "../src/assets/icon";
import HeaderLayout from "./Component/Header";
import Main from "./Component/Main";
import Footer from "./Component/Footer";
import Home from "./Component/Home";
import Mice from "./Component/Mice";
import Introduce from "./Component/Introduce";
import Reflect from "./Component/Reflect";
import Booked from "./Component/Booked";
import User from "./Component/User";
import Details from "./Component/Details";
import Infor from "./Component/Booking/Infor";
import Pay from "./Component/Booking/Pay";
import Complete from "./Component/Booking/Complete";

function App() {
  return (
    <>
      <Router>
        <HeaderLayout />

        <Main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/mice" element={<Mice />} />
            <Route path="/introduce" element={<Introduce />} />
            <Route path="/contact" element={<Reflect />} />
            <Route path="/booked" element={<Booked />} />
            <Route path="/user" element={<User />} />
            <Route path="/detail" element={<Details />} />

            <Route path="/booking">
              <Route path="infor" element={<Infor />} />
              <Route path="pay" element={<Pay />} />
              <Route path="complete" element={<Complete />} />
            </Route>
          </Routes>
        </Main>

        <Footer />
      </Router>
    </>
  );
}

export default App;
