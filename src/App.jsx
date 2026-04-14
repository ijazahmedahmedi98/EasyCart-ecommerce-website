import { Route, Routes } from "react-router-dom";
import "./App.css";
import { HomePageLayout } from "./pages/HomePageLayout";
import { Cart } from "./pages/Cart";

function App() {
  return <>
 <Routes>
  <Route path="/" element={ <HomePageLayout  />} />
  <Route path="cart" element={<Cart/>} />
 </Routes>
  </>;
}

export default App;
