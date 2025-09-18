import React, { useState, useMemo } from "react";
import DataTable from "react-data-table-component";

const StaffAttendance = () => {
  const [activeTab, setActiveTab] = useState("Active");

  const columns = [
    {
      name: "S No",
      selector: (row) => row.sno,
      sortable: true,
    },
    {
      name: "ID",
      selector: (row) => row.id,
      sortable: true,
    },
    {
      name: "Date",
      selector: (row) => row.date,
      sortable: true,
    },
    {
      name: "Attendance Date",
      selector: (row) => row.attendanceDate,
      sortable: true,
    },
    {
      name: "Day",
      selector: (row) => row.day,
      sortable: true,
    },
    {
      name: "Staff Name",
      selector: (row) => row.staffName,
      sortable: true,
    },
    {
      name: "Department",
      selector: (row) => row.department,
      sortable: true,
    },
    {
      name: "Clock In",
      selector: (row) => row.clockIn,
      sortable: true,
    },
    {
      name: "Clock Out",
      selector: (row) => row.clockOut,
      sortable: true,
    },
    {
      name: "Routine In",
      selector: (row) => row.routineIn,
      sortable: true,
    },
    {
      name: "Late/Early",
      selector: (row) => row.lateEarly,
      sortable: true,
    },
    {
      name: "Created",
      selector: (row) => row.created,
      sortable: true,
    },
    {
      name: "Last Updated",
      selector: (row) => row.lastUpdated,
      sortable: true,
    },
    {
      name: "Action",
      cell: () => <button className="btn btn-primary btn-sm">View</button>,
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
  ];

  const allData = [
    {
      sno: 1,
      id: 15060,
      date: "18/08/2025",
      attendanceDate: "18/09/2025",
      day: "Thursday",
      staffName: "Robert Antony R",
      department: "Loans & Registrations",
      clockIn: "01:53PM",
      clockOut: "-",
      routineIn: "09:00AM",
      lateEarly: "04:53(Late)",
      created: "Robert Antony R",
      lastUpdated: "N/A",
      status: "Active",
    },
    {
      sno: 2,
      id: 15057,
      date: "18/09/2025",
      attendanceDate: "18/09/2025",
      day: "Thursday",
      staffName: "Yasodha",
      department: "Accounts & Admin",
      clockIn: "10:37AM",
      clockOut: "08:07PM",
      routineIn: "09:00AM",
      lateEarly: "01:37(Late)",
      created: "Yasodha",
      lastUpdated: "N/A",
      status: "Active",
    },
    {
      sno: 3,
      id: 15056,
      date: "18/09/2025",
      attendanceDate: "18/09/2025",
      day: "Thursday",
      staffName: "Pradeep Kumar",
      department: "Marketing & Sales",
      clockIn: "10:09AM",
      clockOut: "06:02PM",
      routineIn: "09:00AM",
      lateEarly: "01:09(Late)",
      created: "Pradeep Kumar",
      lastUpdated: "N/A",
      status: "Active",
    },
    {
      sno: 4,
      id: 15055,
      date: "18/09/2025",
      attendanceDate: "18/09/2025",
      day: "Thursday",
      staffName: "Karthik",
      department: "IT Department",
      clockIn: "09:44AM",
      clockOut: "07:30PM",
      routineIn: "09:00AM",
      lateEarly: "00:44(Late)",
      created: "Karthik",
      lastUpdated: "N/A",
      status: "Active",
    },
    {
      sno: 5,
      id: 15054,
      date: "18/09/2025",
      attendanceDate: "18/09/2025",
      day: "Thursday",
      staffName: "Hariprasath.S",
      department: "IT Department",
      clockIn: "09:41AM",
      clockOut: "-",
      routineIn: "09:00AM",
      lateEarly: "00:41(Late)",
      created: "Hariprasath.S",
      lastUpdated: "N/A",
      status: "Cancelled",
    },
    {
      sno: 6,
      id: 15053,
      date: "18/09/2025",
      attendanceDate: "18/09/2025",
      day: "Thursday",
      staffName: "Kowsalya",
      department: "Marketing & Sales",
      clockIn: "09:39AM",
      clockOut: "-",
      routineIn: "09:00AM",
      lateEarly: "00:39(Late)",
      created: "Kowsalya",
      lastUpdated: "N/A",
      status: "Active",
    },
    {
      sno: 7,
      id: 15052,
      date: "18/09/2025",
      attendanceDate: "18/09/2025",
      day: "Thursday",
      staffName: "kavipriya",
      department: "Marketing & Sales",
      clockIn: "09:42AM",
      clockOut: "06:03PM",
      routineIn: "09:00AM",
      lateEarly: "00:42(Late)",
      created: "kavipriya",
      lastUpdated: "N/A",
      status: "Active",
    },
    {
      sno: 8,
      id: 15051,
      date: "18/09/2025",
      attendanceDate: "18/09/2025",
      day: "Thursday",
      staffName: "Narmatha",
      department: "Marketing & Sales",
      clockIn: "09:38AM",
      clockOut: "-",
      routineIn: "09:00AM",
      lateEarly: "00:38(Late)",
      created: "Narmatha",
      lastUpdated: "N/A",
      status: "Cancelled",
    },
    {
      sno: 9,
      id: 15050,
      date: "18/09/2025",
      attendanceDate: "18/09/2025",
      day: "Thursday",
      staffName: "Kesavan . A",
      department: "IT Department",
      clockIn: "09:37AM",
      clockOut: "06:37PM",
      routineIn: "09:00AM",
      lateEarly: "00:37(Late)",
      created: "Kesavan . A",
      lastUpdated: "N/A",
      status: "Active",
    },
    {
      sno: 10,
      id: 15049,
      date: "18/09/2025",
      attendanceDate: "18/09/2025",
      day: "Thursday",
      staffName: "Gowsalya",
      department: "IT Department",
      clockIn: "09:33AM",
      clockOut: "06:38PM",
      routineIn: "09:00AM",
      lateEarly: "00:33(Late)",
      created: "Gowsalya",
      lastUpdated: "N/A",
      status: "Active",
    },
  ];

  const filteredData = useMemo(() => {
    return allData.filter((item) => item.status === activeTab);
  }, [activeTab]);

  const customStyles = {
    headCells: {
      style: {
        fontWeight: "bold",
        color: "#333",
      },
    },
    rows: {
      style: {
        "&:nth-of-type(even)": {
          backgroundColor: "#f9f9f9",
        },
        "&:not(:last-of-type)": {
          borderBottomColor: "#eee",
        },
      },
    },
    pagination: {
      style: {
        borderTopColor: "#ddd",
        backgroundColor: "#f1f1f1",
      },
    },
  };

  return (
    <div className="container-fluid mt-3">
      <div className="card">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h2 className="mb-0">ATTENDANCE ALL</h2>
          <div>
            <button className="btn btn-success me-2">
              <i className="fas fa-upload"></i> Import
            </button>
            <button className="btn btn-primary">
              <i className="fas fa-plus"></i> Add New
            </button>
          </div>
        </div>
        <div className="card-body">
          <div className="mb-3">
            <ul className="nav nav-tabs">
              <li className="nav-item">
                <a
                  className={`nav-link ${
                    activeTab === "Active" ? "active" : ""
                  }`}
                  aria-current="page"
                  href="#"
                  onClick={() => setActiveTab("Active")}
                >
                  Active
                </a>
              </li>
              <li className="nav-item">
                <a
                  className={`nav-link ${
                    activeTab === "Cancelled" ? "active" : ""
                  }`}
                  href="#"
                  onClick={() => setActiveTab("Cancelled")}
                >
                  Cancelled
                </a>
              </li>
            </ul>
          </div>

          <div className="row mb-3 align-items-center">
            <div className="col-md-3">
              <select className="form-select">
                <option>Month</option>
                <option>Sep 2025</option>
              </select>
            </div>
            <div className="col-md-3">
              <select className="form-select">
                <option>Employee</option>
                <option>All</option>
              </select>
            </div>
            <div className="col-md-3">
              <select className="form-select">
                <option>Department</option>
                <option>All</option>
              </select>
            </div>
            <div className="col-md-3 text-end">
              <button className="btn btn-info">
                <i className="fas fa-filter"></i> Employee Summary
              </button>
            </div>
          </div>

          <div className="d-flex justify-content-between align-items-center mb-3">
            <div>
              <label className="me-2">
                Show{" "}
                <select className="form-select form-select-sm d-inline-block w-auto">
                  <option>10</option>
                  <option>25</option>
                  <option>50</option>
                </select>{" "}
                entries
              </label>
            </div>
            <div className="input-group w-auto">
              <span className="input-group-text">Search:</span>
              <input type="text" className="form-control form-control-sm" />
            </div>
          </div>

          <DataTable
            columns={columns}
            data={filteredData}
            pagination
            highlightOnHover
            pointerOnHover
            responsive
            customStyles={customStyles}
            className="table table-bordered"
          />
        </div>
      </div>
    </div>
  );
};

export default StaffAttendance;
