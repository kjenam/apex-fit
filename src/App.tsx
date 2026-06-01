import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";
import Onboarding from "./pages/Onboarding/Onboarding";
import Profile from "./pages/Profile/Profile";
import Auth from "./pages/Auth/Auth";
import Account from "./pages/Account/Account";
import Navbar from "./components/layout/Navbar";
import AuthProvider from "./context/AuthContext";
import { NeonAuthUIProvider } from "@neondatabase/auth-ui";
import { authClient } from "./lib/auth";

function App() {
  return (
    <NeonAuthUIProvider authClient={authClient}>
     <AuthProvider>
        <BrowserRouter>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1 pt-16">
              <Routes>
                <Route path="/" element={<Home />}></Route>
                <Route path="/onboarding" element={<Onboarding />}></Route>
                <Route path="/profile" element={<Profile />}></Route>
                <Route path="/auth/:pathname" element={<Auth />}></Route>
                <Route path="/account/:pathname" element={<Account />}></Route>
              </Routes>
            </main>
          </div>
        </BrowserRouter>
        </AuthProvider>
        </NeonAuthUIProvider>
  );
}

export default App;
