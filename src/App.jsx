import React, { lazy, Suspense, useState } from "react";
import { Route, Routes } from "react-router-dom";
import './Style.css'

const LandingPage = lazy(() => import("./Pages/LandingPages/LandingPage"));
const ThankyouPage = lazy(() => import("./Pages/ThankYou/ThankyouPage"));
const App = () => {
  return (
    <>
      <Suspense>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/ThankyouPage" element={<ThankyouPage />} />
        </Routes>
      </Suspense>
    </>
  )
}

export default App
