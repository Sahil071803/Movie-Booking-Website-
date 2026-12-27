
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import SeatSelection from "./pages/SeatSelection";
import BookingPayment from "./pages/BookingPayment";
import BookingConfirmation from "./pages/BookingConfirmation";
import Register from "./pages/Register";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Snacks from "./pages/Snacks";

// Components
import ShowtimeSelection from "./components/ShowtimeSelection";
import ProtectedRoute from "./components/ProtectedRoute";

// Styles
import "./styles/auth.css";
import "./styles/signup.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC ROUTES */}

        <Route path="/" element={<Home />} />

        <Route path="/register" element={<Register />} />

        <Route path="/signup" element={<Signup />} />

        <Route
          path="/login"
          element={<Navigate to="/register" replace />}
        />

        <Route
          path="/movie/:title"
          element={<MovieDetails />}
        />

        {/* PROTECTED ROUTES */}

        <Route element={<ProtectedRoute />}>

          <Route
            path="/showtime/:title"
            element={<ShowtimeSelection />}
          />

          <Route
            path="/seats/:title"
            element={<SeatSelection />}
          />

          <Route
            path="/snacks/:title"
            element={<Snacks />}
          />

          <Route
            path="/checkout/:title"
            element={<BookingPayment />}
          />

          <Route
            path="/confirmation/:title"
            element={<BookingConfirmation />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />

          <Route
            path="/settings"
            element={<Settings />}
          />

        </Route>

        {/* UNKNOWN ROUTES */}

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
