import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import Layout from "./components/layout";
import Home from "./pages/home";
import Catalog from "./pages/catalog";
import About from "./pages/about";
import SignUp from "./pages/signUp";
import Solutions from "./pages/solutions";

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route
            path="/"
            element={<Home />}
          />
					<Route path="/catalog" element={<Catalog />} />
					<Route path="/about" element={<About />} />
					<Route path="/sign-up" element={<SignUp />} />
					<Route path="/solutions" element={<Solutions />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}