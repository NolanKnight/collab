import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import Layout from "./components/layout";
import Home from "./pages/home";
import Catalog from "./pages/catalog";
import About from "./pages/about";
import SignIn from "./pages/signIn";
import Solutions from "./pages/solutions";
import Profile from "./pages/profile";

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
					<Route path="/sign-in" element={<SignIn />} />
					<Route path="/solutions" element={<Solutions />} />
					<Route path="/profile" element={<Profile />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}