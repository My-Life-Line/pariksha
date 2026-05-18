import {

  FaClipboardList,
  FaVideo,
  FaUsers,
  FaChartBar

} from "react-icons/fa"

function AdminDashboard() {

  return (

    <div className="admin-dashboard">

      <h2>
        Admin Dashboard
      </h2>

      <div className="admin-grid">

        <div className="admin-card">

          <FaClipboardList
            className="admin-icon"
          />

          <h3>
            Create Assessment
          </h3>

          <p>
            Add MCQ and coding questions
          </p>

          <button>
            Manage Tests
          </button>

        </div>

        <div className="admin-card">

          <FaVideo
            className="admin-icon"
          />

          <h3>
            Conduct Interviews
          </h3>

          <p>
            Schedule and manage interviews
          </p>

          <button>
            Start Interview
          </button>

        </div>

        <div className="admin-card">

          <FaUsers
            className="admin-icon"
          />

          <h3>
            Student Management
          </h3>

          <p>
            View all registered students
          </p>

          <button>
            View Students
          </button>

        </div>

        <div className="admin-card">

          <FaChartBar
            className="admin-icon"
          />

          <h3>
            Publish Results
          </h3>

          <p>
            Upload grades and feedback
          </p>

          <button>
            Publish
          </button>

        </div>

      </div>

    </div>

  )

}

export default AdminDashboard