
import Navbar from "./components/navbar"
import About from "./pages/about"
import Favourite from "./pages/favourite";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import DictionaryHome from "./pages/dictionary_home";
import DepositPage from "./pages/deposit_page";

function App() {
  return (
  //  <deposit_page />
    <>
    
    <Router>

      <Navbar />
      <Routes>

        <Route index element={<DictionaryHome />} />
        <Route path="about" element={<About />} />
        <Route path="favourite" element={<Favourite />} />
        <Route path="deposit" element={<DepositPage />} />

      </Routes>

    </Router>

    </>

   
  
  );
}

export default App;
