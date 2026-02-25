import { BrowserRouter, HashRouter } from "react-router-dom";
import Footer from "./Components/Footer/Footer";
import Navbar from "./Components/Navbar/Navbar";
import Admin from "./Pages/Admin";

export const backend_url = "https://shopper-backend-q43b.onrender.com";
// export const backend_url = "http://localhost:4000";
export const currency = '₹';

function App() {
  return (
    <HashRouter>
      <div>
        <Navbar />
        <Admin />
        <Footer />
      </div>
    </HashRouter>
  );
}

export default App;


