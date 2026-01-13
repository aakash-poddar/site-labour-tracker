import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import FormPage from "./pages/FormPage";
import ViewPage from "./pages/ViewPage";
import EditLabour from "./pages/EditLabour";
import { getData } from "./api";
import "./App.css";

export default function App() {
  const [sidebar, setSidebar] = useState(true);
  const [page, setPage] = useState("form");

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadOnce = async () => {
    if (data.length > 0) return;
    setLoading(true);
    const res = await getData();
    setData(res);
    setLoading(false);
  };

  useEffect(() => {
    loadOnce();
  }, []);

  return (
    <BrowserRouter>
      <div className="app">
        <div className="topbar">
          <button onClick={() => setSidebar(!sidebar)}>☰</button>
          <h2>Labour Management</h2>
        </div>

        <div className="layout">
          <Sidebar open={sidebar} setPage={setPage} />

          <div className="content">
            <Routes>
              {/* NORMAL PAGES */}
              <Route
                path="/"
                element={page === "form" ? <FormPage /> : (
                  <ViewPage
                    data={data}
                    loading={loading}
                    loadOnce={loadOnce}
                    setData={setData}
                  />
                )}
              />

              {/* EDIT PAGE */}
              <Route
                path="/edit/:uid"
                element={
                  <EditLabour
                    data={data}
                    setData={setData}
                  />
                }
              />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}
