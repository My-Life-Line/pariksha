import './App.css'

import { useState } from "react"
import Profile from "./pages/Profile"

import ProtectedRoute from "./routes/ProtectedRoute"
import AdminDashboard from "./pages/AdminDashboard"

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom"

import Navbar from "./components/Navbar"

import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import Assessment from "./pages/Assessment"
import Interview from "./pages/Interview"

function App() {

  const [darkMode,
    setDarkMode] = useState(true)

  return (

    <BrowserRouter>

      <div
        className={
          darkMode
          ? "container dark"
          : "container light"
        }
      >

        <h1>
          PARIKSHA
        </h1>
        <h3>"Let's Crack It"</h3>

        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        <div className="section">

          <Routes>

            <Route
              path="/"
              element={<Login />}
            />

            <Route
              path="/register"
              element={<Register />}
            />

            <Route
              path="/dashboard"

              element={

                <ProtectedRoute>

                  <Dashboard />

                </ProtectedRoute>

              }
            />

            <Route
              path="/assessment"

              element={

                <ProtectedRoute>

                  <Assessment />

                </ProtectedRoute>

              }
            />
            <Route
  path="/admin"

  element={

    <ProtectedRoute>

      <AdminDashboard />

    </ProtectedRoute>

  }
/>

            <Route
              path="/interview"

              element={

                <ProtectedRoute>

                  <Interview />

                </ProtectedRoute>

              }
            />
            <Route
  path="/profile"

  element={

    <ProtectedRoute>

      <Profile />

    </ProtectedRoute>

  }
/>

          </Routes>

        </div>

      </div>

    </BrowserRouter>

  )

}

export default App