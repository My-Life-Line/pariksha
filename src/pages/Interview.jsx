import {

  FaMicrophone,
  FaVideo,
  FaDesktop,
  FaPhoneSlash

} from "react-icons/fa"

function Interview() {

  return (

    <div>

      <h2>
        Interview Module
      </h2>

      <div className="main-interview-layout">

        <div className="left-panel">

          <div className="interviewer-video">

            Interviewer Screen

          </div>

          <div className="candidate-video">

            Candidate Camera

          </div>

          <div className="control-buttons">

  <button className="icon-btn">

    <FaMicrophone />

  </button>

  <button className="icon-btn">

    <FaVideo />

  </button>

  <button className="icon-btn">

    <FaDesktop />

  </button>

  <button className="icon-btn end-btn">

    <FaPhoneSlash />

  </button>

</div>

        </div>

        <div className="right-panel">

          <div className="problem-section">

            <h3>
              Coding Problem
            </h3>

            <p>

              Write a function to
              reverse a string.

            </p>

            <h4>
              Example
            </h4>

            <p>

              Input : hello

            </p>

            <p>

              Output : olleh

            </p>

          </div>

          <textarea
            className="interview-editor"

            defaultValue={
`function reverseString(str){

  return str
    .split("")
    .reverse()
    .join("")

}`
            }
          />

          <div className="output-console">

            Output Console

          </div>

        </div>

      </div>

    </div>

  )

}

export default Interview