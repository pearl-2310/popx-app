function Account() {
  return (
    <div className="page account-page">
      <div className="account-header">
        Account Settings
      </div>

      <div className="account-info">
        <div className="profile-section">
          <img
            src="https://i.pravatar.cc/150?img=5"
            alt="profile"
            className="profile-pic"
          />

          <div>
            <h3>Marry Doe</h3>
            <p>marrydoe@gmail.com</p>
          </div>
        </div>

        <p className="account-description">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et
          Dolore Magna Aliquyam Erat, Sed Diam.
        </p>
      </div>
    </div>
  );
}

export default Account;