import Home from "./pages/Home";
import Privacy from "./pages/Privacy";
import CookieConsent from "./components/CookieConsent";

// Two pages, each opened by a full page load: vercel.json sends /privacy to this same app.
const path = window.location.pathname.replace(/\/+$/, "") || "/";

function App() {
  return (
    <>
      {path === "/privacy" ? <Privacy /> : <Home />}
      <CookieConsent />
    </>
  );
}

export default App;
