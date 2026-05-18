import { useNavigate } from "react-router-dom"
import {

  FaUserGraduate,
  FaClipboardCheck,
  FaVideo,
  FaChartLine,
  FaBell,
  FaCode,
  FaLaptopCode,
  FaCalendarAlt

}
 from "react-icons/fa"

function Dashboard() {
    const navigate = useNavigate()

  return (

    <div className="dashboard-layout">

      <div className="dashboard-sidebar">

        <h2>
          Dashboard
        </h2>

        <ul>

          <li>
            Home
          </li>

          <li>
            Assessments
          </li>

          <li>
            Interviews
          </li>

          <li>
            Results
          </li>

          <li>
            Settings
          </li>

        </ul>

      </div>

      <div className="dashboard-main">

        <div className="dashboard-header">

          <div>

            <h2>
              Welcome Back, Mohit
            </h2>

            <p>
              Track your assessments and interviews
            </p>

          </div>

          <div className="profile-box">

            <FaBell />

            <div

  className="profile-avatar"

  onClick={() =>
    navigate("/profile")
  }

>

  M

</div>

          </div>

        </div>

        <div className="stats-grid">

          <div className="stat-card">

            <FaClipboardCheck
              className="dashboard-icon"
            />

            <h3>
              12
            </h3>

            <p>
              Assessments
            </p>

            <div className="progress-bar">

              <div
                className="progress-fill"
                style={{width:"75%"}}
              />

            </div>

          </div>

          <div className="stat-card">

            <FaVideo
              className="dashboard-icon"
            />

            <h3>
              5
            </h3>

            <p>
              Interviews
            </p>

            <div className="progress-bar">

              <div
                className="progress-fill"
                style={{width:"55%"}}
              />

            </div>

          </div>

          <div className="stat-card">

            <FaChartLine
              className="dashboard-icon"
            />

            <h3>
              85%
            </h3>

            <p>
              Performance
            </p>

            <div className="progress-bar">

              <div
                className="progress-fill"
                style={{width:"85%"}}
              />

            </div>

          </div>

          <div className="stat-card">

            <FaUserGraduate
              className="dashboard-icon"
            />

            <h3>
              8
            </h3>

            <p>
              Completed
            </p>

            <div className="progress-bar">

              <div
                className="progress-fill"
                style={{width:"65%"}}
              />

            </div>

          </div>

        </div>

        <div className="dashboard-sections">

          <div className="recent-tests">

            <div className="section-title">

              <FaCode />

              <h3>
                Recent Assessments
              </h3>

            </div>

            <table>

              <thead>

                <tr>

                  <th>
                    Test
                  </th>

                  <th>
                    Score
                  </th>

                  <th>
                    Status
                  </th>

                </tr>

              </thead>

              <tbody>

                <tr>

                  <td>
                    React Basics
                  </td>

                  <td>
                    85%
                  </td>

                  <td className="status-success">
                    Completed
                  </td>

                </tr>

                <tr>

                  <td>
                    JavaScript
                  </td>

                  <td>
                    90%
                  </td>

                  <td className="status-success">
                    Completed
                  </td>

                </tr>

                <tr>

                  <td>
                    CSS Advanced
                  </td>

                  <td>
                    78%
                  </td>

                  <td className="status-pending">
                    Pending
                  </td>

                </tr>

              </tbody>

            </table>

          </div>

          <div className="upcoming-interviews">

            <div className="section-title">

              <FaCalendarAlt />

              <h3>
                Upcoming Interviews
              </h3>

            </div>

            <div className="interview-card">

              <div>

                <h4>
                  Frontend Developer
                </h4>

                <p>
                  Tomorrow - 10 AM
                </p>

              </div>

              <FaLaptopCode />

            </div>

            <div className="interview-card">

              <div>

                <h4>
                  React Developer
                </h4>

                <p>
                  Friday - 2 PM
                </p>

              </div>

              <FaLaptopCode />

            </div>

            <div className="activity-box">

              <h3>
                Recent Activity
              </h3>

              <p>
                Completed React Assessment
              </p>

              <p>
                Interview scheduled with HR
              </p>

              <p>
                Profile updated successfully
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>

  )

}

export default Dashboard