import React, { useState, useMemo } from "react";
import styled from "styled-components";
import DataTable from "react-data-table-component";

const PageContainer = styled.div`
  padding: 20px;
  background-color: #f8f9fa;
  min-height: 100vh;

  @media (max-width: 768px) {
    padding: 10px;
  }
`;

const StyledCard = styled.div`
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  margin-bottom: 20px;
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  border-bottom: 1px solid #dee2e6;
  background-color: #f1f1f1;
  border-top-left-radius: 8px;
  border-top-right-radius: 8px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
`;

const CardTitle = styled.h2`
  margin-bottom: 0;
  color: #343a40;
  font-size: 1.8rem;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;

  @media (max-width: 768px) {
    flex-direction: column;
    width: 100%;
  }
`;

const ActionButton = styled.button`
  background-color: #007bff;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;
  display: flex;
  align-items: center;
  transition: background-color 0.3s ease, transform 0.2s ease;

  &:hover {
    background-color: #0056b3;
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }

  &.btn-success {
    background-color: #28a745;
    &:hover {
      background-color: #218838;
    }
  }

  @media (max-width: 768px) {
    width: 100%;
    justify-content: center;
  }
`;

const CardBody = styled.div`
  padding: 15px;
`;

const NavTabs = styled.ul`
  display: flex;
  border-bottom: 1px solid #dee2e6;
  margin-bottom: 15px;

  @media (max-width: 768px) {
    flex-wrap: wrap;
    width: 100%;
  }
`;

const NavItem = styled.li`
  .nav-link {
    padding: 10px 15px;
    color: #007bff;
    text-decoration: none;
    border: 1px solid transparent;
    border-top-left-radius: 0.25rem;
    border-top-right-radius: 0.25rem;
    transition: color 0.3s ease, background-color 0.3s ease,
      border-color 0.3s ease;

    &:hover {
      border-color: #e9ecef #e9ecef #dee2e6;
      background-color: #e9ecef;
    }

    &.active {
      color: #495057;
      background-color: #fff;
      border-color: #dee2e6 #dee2e6 #fff;
    }

    @media (max-width: 768px) {
      width: 100%;
      text-align: center;
      border-radius: 0;
      border-bottom: none;
    }
  }
`;

const FilterRow = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
  margin-bottom: 15px;

  @media (max-width: 768px) {
    flex-direction: column;
    width: 100%;
    align-items: flex-start;
  }
`;

const Select = styled.select`
  padding: 8px 12px;
  border: 1px solid #ced4da;
  border-radius: 5px;
  font-size: 14px;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;

  &:focus {
    border-color: #007bff;
    box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
    outline: none;
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const FilterButton = styled.button`
  background-color: #17a2b8; /* info */
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s ease, transform 0.2s ease;

  &:hover {
    background-color: #138496;
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const DataTableControls = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    width: 100%;
  }
`;

const EntriesPerPage = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;

  select {
    padding: 6px 10px;
    border: 1px solid #ced4da;
    border-radius: 5px;
    font-size: 14px;
  }
`;

const SearchInputGroup = styled.div`
  display: flex;
  align-items: center;

  span {
    padding: 8px 12px;
    border: 1px solid #ced4da;
    border-right: none;
    border-radius: 5px 0 0 5px;
    background-color: #e9ecef;
    color: #495057;
    font-size: 14px;
  }

  input {
    padding: 8px 12px;
    border: 1px solid #ced4da;
    border-left: none;
    border-radius: 0 5px 5px 0;
    font-size: 14px;
    width: 200px;
    transition: border-color 0.3s ease, box-shadow 0.3s ease;

    &:focus {
      border-color: #007bff;
      box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
      outline: none;
    }

    @media (max-width: 768px) {
      width: 100%;
    }
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;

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
      cell: () => <ActionButton>View</ActionButton>,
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
    <PageContainer>
      <StyledCard>
        <CardHeader>
          <CardTitle>ATTENDANCE ALL</CardTitle>
          <ButtonGroup>
            <ActionButton className="btn-success">
              <i className="fas fa-upload"></i> Import
            </ActionButton>
            <ActionButton>
              <i className="fas fa-plus"></i> Add New
            </ActionButton>
          </ButtonGroup>
        </CardHeader>
        <CardBody>
          <NavTabs>
            <NavItem>
              <a
                className={`nav-link ${activeTab === "Active" ? "active" : ""}`}
                aria-current="page"
                href="#"
                onClick={() => setActiveTab("Active")}
              >
                Active
              </a>
            </NavItem>
            <NavItem>
              <a
                className={`nav-link ${
                  activeTab === "Cancelled" ? "active" : ""
                }`}
                href="#"
                onClick={() => setActiveTab("Cancelled")}
              >
                Cancelled
              </a>
            </NavItem>
          </NavTabs>

          <FilterRow>
            <Select>
              <option>Month</option>
              <option>Sep 2025</option>
            </Select>
            <Select>
              <option>Employee</option>
              <option>All</option>
            </Select>
            <Select>
              <option>Department</option>
              <option>All</option>
            </Select>
            <FilterButton>
              <i className="fas fa-filter"></i> Employee Summary
            </FilterButton>
          </FilterRow>

          <DataTableControls>
            <EntriesPerPage>
              <label>
                Show{" "}
                <select>
                  <option>10</option>
                  <option>25</option>
                  <option>50</option>
                </select>{" "}
                entries
              </label>
            </EntriesPerPage>
            <SearchInputGroup>
              <span>Search:</span>
              <input type="text" />
            </SearchInputGroup>
          </DataTableControls>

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
        </CardBody>
      </StyledCard>
    </PageContainer>
  );
};

export default StaffAttendance;
