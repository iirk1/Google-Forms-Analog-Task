import { Outlet } from "react-router-dom";
import "./styles/reset.css";
import "./styles/main.scss";
import { Header } from "./sharedComponents/Header";
import { Footer } from "./sharedComponents/Footer";

function App() {
  return (
    <>
      <div className="app">
        <Header />
        <div className="main">
          <Outlet />
        </div>
        <Footer />
      </div>
    </>
  );
}

export default App;
