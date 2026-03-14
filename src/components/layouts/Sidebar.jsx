import React from "react";
import { Link } from "react-router-dom"; 
import userImg from "../../assets/img/user.jpg"; 

const Sidebar = () => {
  return (
    <div className="sidebar pe-4 pb-3">
      <nav className="navbar bg-light navbar-light">
        <Link to="/" className="navbar-brand mx-4 mb-3">
          <h3 className="text-primary">
            <i className="fa fa-hashtag me-2" />
            ADMIN
          </h3>
        </Link>

        <div className="d-flex align-items-center ms-4 mb-4">
          <div className="position-relative">
            <img
              className="rounded-circle"
              src={userImg}
              alt="Admin"
              style={{ width: 40, height: 40 }}
            />
            <div className="bg-success rounded-circle border border-2 border-white position-absolute end-0 bottom-0 p-1" />
          </div>
          <div className="ms-3">
            <h6 className="mb-0">Jhon Doe</h6>
            <span>Admin</span>
          </div>
        </div>

        <div className="navbar-nav w-100">
          <Link to="/" className="nav-item nav-link active">
            <i className="fa fa-tachometer-alt me-2" />
            Dashboard
          </Link>

          <div className="nav-item dropdown">
            <a
              href="#"
              className="nav-link dropdown-toggle"
              data-bs-toggle="dropdown"
            >
              <i className="fa fa-laptop me-2" />
              Elements
            </a>
            <div className="dropdown-menu bg-transparent border-0">
              <Link to="/buttons" className="dropdown-item">
                Buttons
              </Link>
              <Link to="/typography" className="dropdown-item">
                Typography
              </Link>
              <Link to="/elements" className="dropdown-item">
                Other Elements
              </Link>
            </div>
          </div>

          <Link to="/doctor" className="nav-item nav-link">
            <i className="fa fa-th me-2" />
           Manage Doctor
          </Link>
          <Link to="/forms" className="nav-item nav-link">
            <i className="fa fa-keyboard me-2" />
            Forms
          </Link>
          <Link to="/tables" className="nav-item nav-link">
            <i className="fa fa-table me-2" />
            Tables
          </Link>
          <Link to="/charts" className="nav-item nav-link">
            <i className="fa fa-chart-bar me-2" />
            Charts
          </Link>

          <div className="nav-item dropdown">
            <a
              href="#"
              className="nav-link dropdown-toggle"
              data-bs-toggle="dropdown"
            >
              <i className="far fa-file-alt me-2" />
              Pages
            </a>
            <div className="dropdown-menu bg-transparent border-0">
              <Link to="/signin" className="dropdown-item">
                Sign In
              </Link>
              <Link to="/signup" className="dropdown-item">
                Sign Up
              </Link>
              <Link to="/404" className="dropdown-item">
                404 Error
              </Link>
              <Link to="/blank" className="dropdown-item">
                Blank Page
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;