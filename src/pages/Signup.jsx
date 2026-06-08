import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="form-container">
        <h1 className="title">
          Create your
          <br />
          PopX account
        </h1>

        <div className="input-group">
          <label>Full Name *</label>
          <input type="text" placeholder="Marry Doe" />
        </div>

        <div className="input-group">
          <label>Phone Number *</label>
          <input type="text" placeholder="Marry Doe" />
        </div>

        <div className="input-group">
          <label>Email Address *</label>
          <input type="email" placeholder="Marry Doe" />
        </div>

        <div className="input-group">
          <label>Password *</label>
          <input type="password" placeholder="Marry Doe" />
        </div>

        <div className="input-group">
          <label>Company Name</label>
          <input type="text" placeholder="Marry Doe" />
        </div>

        <div className="radio-section">
          <p>Are you an Agency?*</p>

          <label>
            <input type="radio" name="agency" /> Yes
          </label>

          <label style={{ marginLeft: "20px" }}>
            <input type="radio" name="agency" /> No
          </label>
        </div>

        <button
          className="btn-primary create-btn"
          onClick={() => navigate("/account")}
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

export default Signup;