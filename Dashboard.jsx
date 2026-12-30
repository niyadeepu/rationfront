
import { Link } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard-layout">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="sidebar-brand">
          <span className="brand-mark">R</span>
          <h2>RationTrack</h2>
        </div>

        <p className="sidebar-label">MENU</p>

        <nav className="sidebar-nav">
          <Link to="/dashboard" className="active">
            Dashboard
          </Link>

          <Link to="/ration-card">My Ration Card</Link>
          <Link to="/entitlement">Monthly Entitlement</Link>
          <Link to="/stock">Stock Availability</Link>
          <Link to="/queue">Queue Information</Link>
          <Link to="/predictions">Stock Predictions</Link>
          <Link to="/notifications">Notifications</Link>
          <Link to="/profile">My Profile</Link>
        </nav>

        <div className="sidebar-bottom">
          <Link to="/">Log Out</Link>
        </div>

      </aside>

      {/* Main Content */}
      <main className="dashboard-content">

        <header className="dashboard-header">

          <div>
            <p className="welcome-label">USER DASHBOARD</p>
            <h1>Welcome to RationTrack</h1>
            <p className="header-description">
              Your ration information, all in one place.
            </p>
          </div>

          <Link to="/profile" className="profile-button">
            My Account
          </Link>

        </header>

        {/* Welcome message */}
        <section className="welcome-banner">
          <div>
            <h2>Good to have you here!</h2>
            <p>
              Before visiting your ration shop, check the stock
              and queue information to plan your visit.
            </p>
          </div>
        </section>

        {/* Overview */}
        <section className="overview-section">

          <h2>Your Ration Services</h2>

          <p className="section-description">
            Everything you need to manage your monthly ration.
          </p>

          <div className="dashboard-cards">

            <div className="dashboard-card">
              <div className="card-icon">01</div>
              <h3>My Ration Card</h3>
              <p>
                View your ration card details and registered information.
              </p>
              <Link to="/ration-card">View card details →</Link>
            </div>

            <div className="dashboard-card">
              <div className="card-icon">02</div>
              <h3>Monthly Entitlement</h3>
              <p>
                Find out how much ration you are eligible to receive.
              </p>
              <Link to="/entitlement">View entitlement →</Link>
            </div>

            <div className="dashboard-card">
              <div className="card-icon">03</div>
              <h3>Stock Availability</h3>
              <p>
                Check whether rice, wheat, sugar and other items are available.
              </p>
              <Link to="/stock">Check available stock →</Link>
            </div>

            <div className="dashboard-card">
              <div className="card-icon">04</div>
              <h3>Queue Information</h3>
              <p>
                Find the estimated waiting time before visiting your shop.
              </p>
              <Link to="/queue">Check waiting time →</Link>
            </div>

          </div>

        </section>

        {/* Stock information */}
        <section className="stock-section">

          <div className="section-heading-row">
            <div>
              <h2>Ration Shop Stock</h2>
              <p>Current availability of essential items.</p>
            </div>

            <Link to="/stock">View all items →</Link>
          </div>

          <div className="table-container">
            <table>

              <thead>
                <tr>
                  <th>Item</th>
                  <th>Availability</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>Rice</td>
                  <td>Available</td>
                  <td>
                    <span className="status available">
                      In Stock
                    </span>
                  </td>
                </tr>

                <tr>
                  <td>Wheat</td>
                  <td>Available</td>
                  <td>
                    <span className="status available">
                      In Stock
                    </span>
                  </td>
                </tr>

                <tr>
                  <td>Sugar</td>
                  <td>Limited</td>
                  <td>
                    <span className="status limited">
                      Low Stock
                    </span>
                  </td>
                </tr>

                <tr>
                  <td>Kerosene</td>
                  <td>Unavailable</td>
                  <td>
                    <span className="status unavailable">
                      Out of Stock
                    </span>
                  </td>
                </tr>

              </tbody>

            </table>
          </div>

          <p className="demo-note">
            Sample information for demonstration. Actual availability
            will be displayed after connecting to the ration shop system.
          </p>

        </section>

        {/* Helpful reminder */}
        <section className="help-section">
          <h3>A small reminder</h3>
          <p>
            Check the stock availability and estimated waiting time
            before leaving home. It can help you save time and avoid
            unnecessary trips.
          </p>
        </section>

        <footer className="dashboard-footer">
          RationTrack – Making ration services easier for everyone.
        </footer>

      </main>

    </div>
  );
}

export default Dashboard;
