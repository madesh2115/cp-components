import React, { useMemo } from "react";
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
  transition: transform 0.2s ease-in-out;

  &:hover {
    transform: translateY(-3px);
  }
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

const CardBody = styled.div`
  padding: 15px;
`;

const FilterGroup = styled.div`
  display: flex;
  gap: 10px;

  @media (max-width: 768px) {
    flex-direction: column;
    width: 100%;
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

  &.secondary {
    background-color: #6c757d;
    &:hover {
      background-color: #5a6268;
    }
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const StatCardContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const StatCard = styled.div`
  flex: 1 1 calc(33.333% - 15px); /* 3 cards per row on larger screens */
  background-color: #f8f9fa;
  border-radius: 8px;
  padding: 15px;
  text-align: center;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  transition: transform 0.2s ease-in-out;

  &:hover {
    transform: translateY(-3px);
  }

  h3 {
    margin-bottom: 5px;
    color: #343a40;
  }

  p {
    margin-bottom: 0;
    color: #6c757d;
    font-size: 0.9rem;
  }

  @media (max-width: 992px) {
    flex: 1 1 calc(50% - 15px); /* 2 cards per row on medium screens */
  }

  @media (max-width: 576px) {
    flex: 1 1 100%; /* 1 card per row on small screens */
  }
`;

const SearchInputContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    justify-content: flex-start;
    width: 100%;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
`;

const SearchLabel = styled.span`
  margin-right: 10px;

  @media (max-width: 768px) {
    margin-right: 0;
  }
`;

const StyledInputGroup = styled.div`
  display: flex;
  align-items: center;
  width: auto;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const StyledInputGroupText = styled.span`
  padding: 8px 12px;
  border: 1px solid #ced4da;
  border-right: none;
  border-radius: 5px 0 0 5px;
  background-color: #e9ecef;
  color: #495057;
  font-size: 14px;
`;

const StyledFormControl = styled.input`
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
`;

const MyAttendance = () => {
  const columns = [
    {
      name: "Date",
      selector: (row) => row.date,
      sortable: true,
    },
    {
      name: "Day",
      selector: (row) => row.day,
      sortable: true,
    },
    {
      name: "Attendance",
      selector: (row) => row.attendance,
      sortable: true,
      cell: (row) => (
        <span
          className={
            row.attendance === "Present" ? "text-success" : "text-danger"
          }
        >
          {row.attendance}
          {row.permission && (
            <div className="text-muted small">{row.permission}</div>
          )}
        </span>
      ),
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
      name: "Actual Hours",
      selector: (row) => row.actualHours,
      sortable: true,
    },
    {
      name: "Approval",
      selector: (row) => row.approval,
      sortable: true,
      cell: (row) => (
        <button className="btn btn-warning btn-sm rounded-pill">
          {row.approval}
        </button>
      ),
    },
  ];

  const allData = [
    {
      date: "01-09-2025",
      day: "Monday",
      attendance: "Present",
      clockIn: "09:40 AM",
      clockOut: "09:14 PM",
      actualHours: "11h 34m",
      approval: "Pending",
    },
    {
      date: "02-09-2025",
      day: "Tuesday",
      attendance: "Present",
      clockIn: "09:44 AM",
      clockOut: "07:53 PM",
      actualHours: "10h 09m",
      approval: "Pending",
    },
    {
      date: "03-09-2025",
      day: "Wednesday",
      attendance: "Present",
      clockIn: "09:39 AM",
      clockOut: "01:12 PM",
      actualHours: "09h 42m",
      approval: "Pending",
    },
    {
      date: "03-09-2025",
      day: "Wednesday",
      attendance: "",
      clockIn: "03:04 PM",
      clockOut: "07:23 PM",
      actualHours: "",
      approval: "",
    },
    {
      date: "03-09-2025",
      day: "Wednesday",
      attendance: "",
      clockIn: "08:03 PM",
      clockOut: "09:53 PM",
      actualHours: "",
      approval: "",
    },
    {
      date: "04-09-2025",
      day: "Thursday",
      attendance: "Present",
      clockIn: "09:46 AM",
      clockOut: "07:48 PM",
      actualHours: "10h 02m",
      approval: "Pending",
    },
    {
      date: "05-09-2025",
      day: "Friday",
      attendance: "Present",
      clockIn: "09:46 AM",
      clockOut: "05:10 PM",
      actualHours: "08h",
      approval: "Pending",
    },
    {
      date: "05-09-2025",
      day: "Friday",
      attendance: "",
      clockIn: "06:40 PM",
      clockOut: "07:16 PM",
      actualHours: "",
      approval: "",
    },
    {
      date: "06-09-2025",
      day: "Saturday",
      attendance: "Present",
      permission: "1 hour permission in the evening for Tirupati",
      clockIn: "09:39 AM",
      clockOut: "05:38 PM",
      actualHours: "07h 59m",
      approval: "Pending",
    },
    {
      date: "07-09-2025",
      day: "Sunday",
      attendance: "Week off",
      clockIn: "-",
      clockOut: "-",
      actualHours: "-",
      approval: "",
    },
    {
      date: "08-09-2025",
      day: "Monday",
      attendance: "Absent",
      permission: "Tirupati trip",
      clockIn: "-",
      clockOut: "-",
      actualHours: "-",
      approval: "",
    },
    {
      date: "09-09-2025",
      day: "Tuesday",
      attendance: "Absent",
      permission: "Tirupati trip extended",
      clockIn: "-",
      clockOut: "-",
      actualHours: "-",
      approval: "",
    },
    {
      date: "10-09-2025",
      day: "Wednesday",
      attendance: "Present",
      clockIn: "10:45 AM",
      clockOut: "08:34 PM",
      actualHours: "09h 59m",
      approval: "Pending",
    },
    {
      date: "10-09-2025",
      day: "Wednesday",
      attendance: "",
      clockIn: "08:34 PM",
      clockOut: "08:44 PM",
      actualHours: "",
      approval: "",
    },
    {
      date: "11-09-2025",
      day: "Thursday",
      attendance: "Present",
      clockIn: "09:56 AM",
      clockOut: "10:30 PM",
      actualHours: "12h 34m",
      approval: "Pending",
    },
    {
      date: "12-09-2025",
      day: "Friday",
      attendance: "Present",
      permission: "Going to Nallur office to give keyboard and cables",
      clockIn: "10:56 AM",
      clockOut: "07:13 PM",
      actualHours: "07h 45m",
      approval: "Pending",
    },
    {
      date: "13-09-2025",
      day: "Saturday",
      attendance: "Present",
      clockIn: "09:52 AM",
      clockOut: "02:05 PM",
      actualHours: "04h 13m",
      approval: "Pending",
    },
    {
      date: "13-09-2025",
      day: "Saturday",
      attendance: "",
      clockIn: "02:38 PM",
      clockOut: "-",
      actualHours: "",
      approval: "",
    },
    {
      date: "14-09-2025",
      day: "Sunday",
      attendance: "Week off",
      clockIn: "-",
      clockOut: "-",
      actualHours: "-",
      approval: "",
    },
    {
      date: "15-09-2025",
      day: "Monday",
      attendance: "Present",
      clockIn: "09:47 AM",
      clockOut: "09:10 PM",
      actualHours: "11h 23m",
      approval: "Pending",
    },
    {
      date: "16-09-2025",
      day: "Tuesday",
      attendance: "Present",
      clockIn: "09:40 AM",
      clockOut: "07:46 PM",
      actualHours: "10h 06m",
      approval: "Pending",
    },
    {
      date: "17-09-2025",
      day: "Wednesday",
      attendance: "Present",
      clockIn: "09:46 AM",
      clockOut: "08:22 PM",
      actualHours: "10h 36m",
      approval: "Pending",
    },
    {
      date: "18-09-2025",
      day: "Thursday",
      attendance: "Present",
      clockIn: "09:44 AM",
      clockOut: "01:47 PM",
      actualHours: "09h 15m",
      approval: "Pending",
    },
    {
      date: "18-09-2025",
      day: "Thursday",
      attendance: "",
      clockIn: "02:01 PM",
      clockOut: "02:05 PM",
      actualHours: "",
      approval: "",
    },
    {
      date: "18-09-2025",
      day: "Thursday",
      attendance: "",
      clockIn: "02:22 PM",
      clockOut: "07:30 PM",
      actualHours: "",
      approval: "",
    },
  ];

  const filteredData = useMemo(() => {
    return allData;
  }, []);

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
      <div className="d-flex justify-content-end mb-3">
        <button className="btn btn-link text-decoration-none">
          <i className="fas fa-user-friends"></i> Leave & Permissions
        </button>
      </div>

      <StyledCard>
        <CardBody>
          <h4 className="card-title mb-0">Karthik</h4>
          <p className="card-text text-muted">(IT Department)</p>
        </CardBody>
      </StyledCard>

      <StyledCard>
        <CardHeader>
          <FilterGroup>
            <Select>
              <option>September, 2025</option>
              <option>August, 2025</option>
            </Select>
            <Select>
              <option>Detailed</option>
              <option>Summary</option>
            </Select>
            <FilterButton>
              <i className="fas fa-filter"></i> Filter
            </FilterButton>
            <FilterButton className="secondary">
              <i className="fas fa-bars"></i> View
            </FilterButton>
          </FilterGroup>
        </CardHeader>
        <CardBody>
          <StatCardContainer>
            <StatCard>
              <h3>30</h3>
              <p>Calendar Days</p>
            </StatCard>
            <StatCard>
              <h3>2</h3>
              <p>Holidays</p>
            </StatCard>
            <StatCard>
              <h3>28</h3>
              <p>Working Days</p>
            </StatCard>
            <StatCard>
              <h3>14</h3>
              <p>Present</p>
            </StatCard>
            <StatCard>
              <h3>2 / 0</h3>
              <p>Absent / Informed</p>
            </StatCard>
            <StatCard>
              <h3>14</h3>
              <p>Pending For Approval</p>
            </StatCard>
          </StatCardContainer>

          <SearchInputContainer>
            <StyledInputGroup>
              <StyledInputGroupText>Search:</StyledInputGroupText>
              <StyledFormControl type="text" />
            </StyledInputGroup>
          </SearchInputContainer>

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

export default MyAttendance;
