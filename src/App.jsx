import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import SubscriberPage from "./pages/SubscriberPage";
import QrScanner from "./pages/QrScanner";

import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* 
            QR SCANNER
         */}
        <Route
          path="/scan-qr"
          element={<QrScanner />}
        />


        {/* 
            SUBSCRIBER PAGE
         */}
        <Route
          path="/subscriber/:customerId"
          element={<SubscriberPage />}
        />


        {/* HOME*/}
        
        <Route
          path="/"
          element={
            <Navigate
              to="/scan-qr"
              replace
            />
          }
        />


            {/* INVALID URL */}
        
        <Route
          path="*"
          element={
            <Navigate
              to="/scan-qr"
              replace
            />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;