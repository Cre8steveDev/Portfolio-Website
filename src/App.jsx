import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Projects from "./pages/Projects";
import Services from "./pages/Services";
import Blogs from "./pages/Blogs";
import Testimonials from "./pages/Testimonials";
import NotFound from "./pages/NotFound";
import ContactMe from "./pages/ContactMe";

import { Toaster } from "sonner";

const App = () => {
  const [mode, setMode] = useState("light");

  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/contact" element={<ContactMe />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/services" element={<Services />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Toaster position="bottom-right" richColors />
    </BrowserRouter>
  );
};

export default App;

// GLOBAL STATE MANAGEMENT LIBRARIES IN REACT
/**
 * Context API (Inbuilt - useContext(), createContext)
 * Redux/ReduxToolkit (External library - install)
 * zustand (External Library)
 */
