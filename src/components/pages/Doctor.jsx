import React, { useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ApiServices from "../services/ApiServices";
import { useNavigate } from "react-router-dom";

function Doctor() {
  const [showModal, setShowModal] = useState(false);

  const navigate = useNavigate();

  const [doctorData, setDoctorData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    specialization: "",
    qualification: "",
    experience: "",
    consultationFee: "",
    department: "",
    schedules: [
      {
        day_of_week: "",
        start_time: "",
        end_time: "",
        slot_duration: "",
      },
    ],
  });

  const [doctors, setDoctors] = useState([]);

  const handleScheduleChange = (e) => {
    const { name, value } = e.target;

    setDoctorData((prev) => ({
      ...prev,
      schedules: [
        {
          ...prev.schedules[0],
          [name]: value,
        },
      ],
    }));
  };

  const handleSubmit = async () => {
    try {
      let res;

      if (doctorData.doctorId) {
        // UPDATE DOCTOR
        res = await ApiServices.updateDoctor(doctorData);
        toast.success("Doctor updated successfully");
      } else {
        // ADD DOCTOR
        res = await ApiServices.addDoctor(doctorData);
        toast.success("Doctor added successfully");
      }

      setShowModal(false);

      fetchDoctors(); // reload table
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  const handleDelete = async (doctorId) => {
    if (!window.confirm("Are you sure you want to delete this doctor?")) {
      return;
    }

    try {
      const res = await ApiServices.deleteDoctor({
        doctorId: doctorId,
      });

      toast.success("Doctor deleted successfully");

      fetchDoctors(); // reload table
    } catch (error) {
      console.log(error);

      toast.error(error.response?.data?.message || "Delete failed");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setDoctorData({
      ...doctorData,
      [name]: value,
    });
  };

  const fetchDoctors = async () => {
    try {
      const res = await ApiServices.getDoctors();

      console.log(res);

      setDoctors(res.doctors);
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (doctor) => {
    setDoctorData({
      doctorId: doctor.doctorId,
      name: doctor.name,
      email: doctor.email,
      phone: doctor.phone,
      specialization: doctor.specialization,
      qualification: doctor.qualification,
      experience: doctor.experience,
      consultationFee: doctor.consultationFee,
      department: doctor.department,
    });

    setShowModal(true);
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  return (
    <>
      <div
        className="container-xxl position-relative bg-white d-flex p-0"
        style={{ marginRight: "0px" }}
      >
        <div className="content">
          {/* Navbar Start */}
          <nav className="navbar navbar-expand bg-light navbar-light sticky-top px-0 py-0">
            <a href="index.html" className="navbar-brand d-flex d-lg-none me-4">
              <h2 className="text-primary mb-0">
                <i className="fa fa-hashtag" />
              </h2>
            </a>
            <a href="#" className="sidebar-toggler flex-shrink-0 ms-2">
              <i className="fa fa-bars" />
            </a>
            <form className="d-none d-md-flex ms-4">
              <input
                className="form-control border-0"
                type="search"
                placeholder="Search"
              />
            </form>
            <div className="navbar-nav align-items-center ms-auto">
              <div className="nav-item dropdown">
                <a
                  href="#"
                  className="nav-link dropdown-toggle"
                  data-bs-toggle="dropdown"
                >
                  <i className="fa fa-envelope me-lg-2" />
                  <span className="d-none d-lg-inline-flex">Message</span>
                </a>
                <div className="dropdown-menu dropdown-menu-end bg-light border-0 rounded-0 rounded-bottom m-0">
                  <a href="#" className="dropdown-item">
                    <div className="d-flex align-items-center">
                      <img
                        className="rounded-circle"
                        src="img/user.jpg"
                        alt=""
                        style={{ width: 40, height: 40 }}
                      />
                      <div className="ms-2">
                        <h6 className="fw-normal mb-0">
                          Jhon send you a message
                        </h6>
                        <small>15 minutes ago</small>
                      </div>
                    </div>
                  </a>
                  <hr className="dropdown-divider" />
                  <a href="#" className="dropdown-item">
                    <div className="d-flex align-items-center">
                      <img
                        className="rounded-circle"
                        src="img/user.jpg"
                        alt=""
                        style={{ width: 40, height: 40 }}
                      />
                      <div className="ms-2">
                        <h6 className="fw-normal mb-0">
                          Jhon send you a message
                        </h6>
                        <small>15 minutes ago</small>
                      </div>
                    </div>
                  </a>
                  <hr className="dropdown-divider" />
                  <a href="#" className="dropdown-item">
                    <div className="d-flex align-items-center">
                      <img
                        className="rounded-circle"
                        src="img/user.jpg"
                        alt=""
                        style={{ width: 40, height: 40 }}
                      />
                      <div className="ms-2">
                        <h6 className="fw-normal mb-0">
                          Jhon send you a message
                        </h6>
                        <small>15 minutes ago</small>
                      </div>
                    </div>
                  </a>
                  <hr className="dropdown-divider" />
                  <a href="#" className="dropdown-item text-center">
                    See all message
                  </a>
                </div>
              </div>
              <div className="nav-item dropdown">
                <a
                  href="#"
                  className="nav-link dropdown-toggle"
                  data-bs-toggle="dropdown"
                >
                  <i className="fa fa-bell me-lg-2" />
                  <span className="d-none d-lg-inline-flex">Notificatin</span>
                </a>
                <div className="dropdown-menu dropdown-menu-end bg-light border-0 rounded-0 rounded-bottom m-0">
                  <a href="#" className="dropdown-item">
                    <h6 className="fw-normal mb-0">Profile updated</h6>
                    <small>15 minutes ago</small>
                  </a>
                  <hr className="dropdown-divider" />
                  <a href="#" className="dropdown-item">
                    <h6 className="fw-normal mb-0">New user added</h6>
                    <small>15 minutes ago</small>
                  </a>
                  <hr className="dropdown-divider" />
                  <a href="#" className="dropdown-item">
                    <h6 className="fw-normal mb-0">Password changed</h6>
                    <small>15 minutes ago</small>
                  </a>
                  <hr className="dropdown-divider" />
                  <a href="#" className="dropdown-item text-center">
                    See all notifications
                  </a>
                </div>
              </div>
              <div className="nav-item dropdown">
                <a
                  href="#"
                  className="nav-link dropdown-toggle"
                  data-bs-toggle="dropdown"
                >
                  <img
                    className="rounded-circle me-lg-2"
                    src="img/user.jpg"
                    alt=""
                    style={{ width: 40, height: 40 }}
                  />
                  <span className="d-none d-lg-inline-flex">John Doe</span>
                </a>
                <div className="dropdown-menu dropdown-menu-end bg-light border-0 rounded-0 rounded-bottom m-0">
                  <a href="#" className="dropdown-item">
                    My Profile
                  </a>
                  <a href="#" className="dropdown-item">
                    Settings
                  </a>
                  <a href="#" className="dropdown-item">
                    Log Out
                  </a>
                </div>
              </div>
            </div>
          </nav>
          {/* Navbar End */}
          {/* Table Start */}
          <div className="container-fluid pt-4  px-4">
            <div className="row g-4">
              <div className="col-12">
                <div className="bg-light rounded h-100 p-4">
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <h6 className="mb-0">Manage Doctor</h6>

                    <button
                      className="btn btn-primary"
                      onClick={() => {
                        console.log("clicked");
                        setShowModal(true);
                      }}
                    >
                      + Add Doctor
                    </button>
                  </div>

                  <div className="table-responsive">
                    <table className="table text-center">
                      <thead>
                        <tr>
                          <th scope="col">Sr.no</th>
                          <th scope="col">Doctor Name</th>
                          <th scope="col">Specilization</th>
                          <th scope="col">Email</th>
                          <th scope="col">Phone No</th>
                          <th scope="col">Department</th>
                          <th scope="col">Fees</th>
                          <th scope="col">Experience</th>
                          <th scope="col">Qualification</th>
                          <th scope="col">Status</th>
                          <th scope="col">Schedules</th>
                        </tr>
                      </thead>

                      <tbody>
                        {doctors.map((doctor, index) => (
                          <tr key={doctor._id}>
                            <th scope="row">{index + 1}</th>
                            <td>{doctor.name}</td>
                            <td>{doctor.specialization}</td>
                            <td>{doctor.email}</td>
                            <td>{doctor.phone}</td>
                            <td>{doctor.department}</td>
                            <td>{doctor.consultationFee}</td>
                            <td>{doctor.experience}</td>
                            <td>{doctor.qualification}</td>
                            <td>
                              <i
                                className="bi bi-pencil-square text-warning me-3"
                                style={{ cursor: "pointer", fontSize: "22px" }}
                                onClick={() => handleEdit(doctor)}
                              ></i>

                              <i
                                className="bi bi-trash text-danger me-3"
                                style={{ cursor: "pointer", fontSize: "22px" }}
                                onClick={() => handleDelete(doctor.doctorId)}
                              ></i>
                            </td>
<td>
  <button
    className="btn btn-sm btn-primary"
    onClick={() => navigate(`/doctor-schedule/${doctor._id}`)}
  >
    Manage
  </button>
</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Table End */}
          {/* Footer Start */}
          <div className="container-fluid pt-4 px-4">
            <div className="bg-light rounded-top p-4">
              <div className="row">
                <div className="col-12 col-sm-6 text-center text-sm-start">
                  © <a href="#">Your Site Name</a>, All Right Reserved.
                </div>
                <div className="col-12 col-sm-6 text-center text-sm-end">
                  {/*/*** This template is free as long as you keep the footer author’s credit link/attribution link/backlink. If you'd like to use the template without the footer author’s credit link/attribution link/backlink, you can purchase the Credit Removal License from "https://htmlcodex.com/credit-removal". Thank you for your support. *** /*/}
                  Designed By <a href="https://htmlcodex.com">HTML Codex</a>
                </div>
              </div>
            </div>
          </div>
          {/* Footer End */}
        </div>
        {/* Content End */}
        {/* Back to Top */}
        <a
          href="#"
          className="btn btn-lg btn-primary btn-lg-square back-to-top"
        >
          <i className="bi bi-arrow-up" />
        </a>
      </div>

      <a href="#" class="btn btn-lg btn-primary btn-lg-square back-to-top">
        <i class="bi bi-arrow-up"></i>
      </a>

      {showModal && (
        <div className="modal fade show d-block " tabIndex="-1">
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Add Doctor</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>

              <div className="modal-body">
                <form>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label>Name</label>
                      <input
                        type="text"
                        className="form-control"
                        name="name"
                        placeholder="Enter Doctor's name"
                        value={doctorData.name}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label>Email</label>
                      <input
                        type="email"
                        className="form-control"
                        name="email"
                        placeholder="Enter Email"
                        value={doctorData.email}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label>Password</label>
                      <input
                        type="password"
                        className="form-control"
                        name="password"
                        placeholder="Enter password"
                        value={doctorData.password}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label>Phone</label>
                      <input
                        type="text"
                        className="form-control"
                        name="phone"
                        placeholder="Enter Mobile.No"
                        value={doctorData.phone}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label>Specialization</label>
                      <input
                        type="text"
                        className="form-control"
                        name="specialization"
                        placeholder="Enter Specialization"
                        value={doctorData.specialization}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label>Qualification</label>
                      <input
                        type="text"
                        className="form-control"
                        name="qualification"
                        placeholder="Enter Qualification"
                        value={doctorData.qualification}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-4 mb-3">
                      <label>Experience</label>
                      <input
                        type="number"
                        className="form-control"
                        name="experience"
                        placeholder="Enter Experience"
                        value={doctorData.experience}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-4 mb-3">
                      <label>Consultation Fee</label>
                      <input
                        type="number"
                        className="form-control"
                        name="consultationFee"
                        placeholder="Enter Consultation Fees"
                        value={doctorData.consultationFee}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-4 mb-3">
                      <label>Department</label>
                      <input
                        type="text"
                        className="form-control"
                        name="department"
                        placeholder="Enter Department"
                        value={doctorData.department}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <hr />

                  <h6>Schedule</h6>

                  <div className="row">
                    <div className="col-md-3 mb-3">
                      <label>Day of Week</label>
                      <select
                        className="form-control"
                        name="day_of_week"
                        onChange={handleScheduleChange}
                      >
                        <option value="">Select Day</option>
                        <option value="1">Monday</option>
                        <option value="2">Tuesday</option>
                        <option value="3">Wednesday</option>
                        <option value="4">Thursday</option>
                        <option value="5">Friday</option>
                        <option value="6">Saturday</option>
                        <option value="7">Sunday</option>
                      </select>
                    </div>

                    <div className="col-md-3 mb-3">
                      <label>Start Time</label>
                      <input
                        type="time"
                        className="form-control"
                        name="start_time"
                        placeholder="9:00"
                        onChange={handleScheduleChange}
                      />
                    </div>

                    <div className="col-md-3 mb-3">
                      <label>End Time</label>
                      <input
                        type="time"
                        className="form-control"
                        name="end_time"
                        placeholder="15:00"
                        onChange={handleScheduleChange}
                      />
                    </div>

                    <div className="col-md-3 mb-3">
                      <label>Slot Duration</label>
                      <input
                        type="number"
                        className="form-control"
                        name="slot_duration"
                        onChange={handleScheduleChange}
                      />
                    </div>
                  </div>
                </form>
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Close
                </button>

                <button className="btn btn-primary" onClick={handleSubmit}>
                  Save Doctor
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default Doctor;
