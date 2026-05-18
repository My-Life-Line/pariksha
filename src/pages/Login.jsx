import { useState } from "react"

import { useNavigate } from "react-router-dom"

function Login() {

  const navigate = useNavigate()

  const [email,
    setEmail] = useState("")

  const [password,
    setPassword] = useState("")

  const [role,
    setRole] = useState("student")

  function handleLogin(e){

    e.preventDefault()

    localStorage.setItem(
      "isLoggedIn",
      "true"
    )

    localStorage.setItem(
      "role",
      role
    )

    if(role === "admin"){

      navigate("/admin")

    }

    else{

      navigate("/dashboard")

    }

  }

  return (

    <div className="login-page">

      <div className="login-card">

        <h2>
          Login
        </h2>

        <form
          onSubmit={handleLogin}
        >

          <input
            type="email"
            placeholder="Enter Email"

            value={email}

            onChange={(e)=>
              setEmail(
                e.target.value
              )
            }
          />

          <input
            type="password"
            placeholder="Enter Password"

            value={password}

            onChange={(e)=>
              setPassword(
                e.target.value
              )
            }
          />

          <select

            value={role}

            onChange={(e)=>
              setRole(
                e.target.value
              )
            }
          >

            <option value="student">
              Student
            </option>

            <option value="admin">
              Admin / Teacher
            </option>

          </select>

          <button type="submit">

            Login

          </button>

        </form>

      </div>

    </div>

  )

}

export default Login