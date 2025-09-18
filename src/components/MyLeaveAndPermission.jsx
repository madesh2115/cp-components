import React, { useState } from "react";
import styled from "styled-components";

const PageContainer = styled.div`
  padding: 20px;
  background-color: #f8f9fa;
  min-height: 100vh;

  @media (max-width: 768px) {
    padding: 10px;
  }
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
`;

const Title = styled.h2`
  color: #343a40;
  font-size: 1.8rem;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

const AddButton = styled.button`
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

  svg {
    margin-right: 8px;
  }

  @media (max-width: 768px) {
    width: 100%;
    justify-content: center;
  }
`;

const FilterContainer = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  gap: 10px;

  @media (max-width: 768px) {
    flex-wrap: wrap;
    justify-content: center;
    width: 100%;
  }
`;

const FilterButton = styled.button`
  background-color: ${(props) => (props.active ? "#007bff" : "#e9ecef")};
  color: ${(props) => (props.active ? "white" : "#495057")};
  border: 1px solid ${(props) => (props.active ? "#007bff" : "#ced4da")};
  padding: 8px 15px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s ease, color 0.3s ease,
    border-color 0.3s ease, opacity 0.3s ease;

  &:hover {
    opacity: 0.9;
  }

  @media (max-width: 768px) {
    flex-grow: 1;
    text-align: center;
    padding: 10px;
  }
`;

const SearchContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    width: 100%;

    & > div {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
  }
`;

const SearchInput = styled.input`
  padding: 8px 12px;
  border: 1px solid #ced4da;
  border-radius: 5px;
  width: 200px;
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

const TableContainer = styled.div`
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  overflow-x: auto; /* Ensures table is scrollable on small screens */
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;

  th,
  td {
    padding: 12px 15px;
    border-bottom: 1px solid #dee2e6;
    text-align: left;
  }

  th {
    background-color: #e9ecef;
    color: #495057;
    font-weight: bold;
    font-size: 14px;
  }

  td {
    font-size: 14px;
    color: #343a40;
  }

  @media (max-width: 768px) {
    th,
    td {
      padding: 8px 10px;
      font-size: 12px;
    }
  }
`;

const ActionButton = styled.button`
  background-color: #6c757d;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  transition: background-color 0.3s ease, transform 0.2s ease;

  &:hover {
    background-color: #5a6268;
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
`;

const PaginationContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 15px;
  background-color: white;
  border-top: 1px solid #dee2e6;
  border-bottom-left-radius: 8px;
  border-bottom-right-radius: 8px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 10px;
    align-items: center;
  }
`;

const PaginationButton = styled.button`
  background-color: ${(props) => (props.active ? "#007bff" : "white")};
  color: ${(props) => (props.active ? "white" : "#007bff")};
  border: 1px solid #007bff;
  padding: 8px 12px;
  margin: 0 5px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s ease, color 0.3s ease,
    border-color 0.3s ease, transform 0.2s ease;

  &:hover {
    background-color: ${(props) => (props.active ? "#0056b3" : "#e7f3ff")};
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    background-color: #e9ecef;
    color: #6c757d;
    border-color: #ced4da;
    cursor: not-allowed;
    transform: none;
  }
`;

const MyLeaveAndPermission = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const leaveData = [
    {
      sno: 1,
      remarks: "Going to Nallur office to give keyboard and cables",
      type: "Permission",
      fromDate: "12/09/2025",
      toDate: "12/09/2025",
      days: "0",
      permissionTime: "1 h: 34 min",
      status: "Pending",
    },
    {
      sno: 2,
      remarks: "Tirupati trip",
      type: "Leave",
      fromDate: "08/09/2025",
      toDate: "08/09/2025",
      days: "1",
      permissionTime: "N/A",
      status: "Pending",
    },
    {
      sno: 3,
      remarks: "1 hour permission in the evening for Tirupati",
      type: "Permission",
      fromDate: "06/09/2025",
      toDate: "06/09/2025",
      days: "0",
      permissionTime: "1 h: 0 min",
      status: "Pending",
    },
    {
      sno: 4,
      remarks: "Home shifting - morning leave on vinayagar chaturthi day",
      type: "Permission",
      fromDate: "27/08/2025",
      toDate: "27/08/2025",
      days: "0",
      permissionTime: "5 h: 0 min",
      status: "Pending",
    },
    {
      sno: 5,
      remarks: "Half day leave - home shifting",
      type: "Permission",
      fromDate: "26/08/2025",
      toDate: "26/08/2025",
      days: "0",
      permissionTime: "3 h: 40 min",
      status: "Pending",
    },
    {
      sno: 6,
      remarks:
        "Not well to start morning, requesting for 2 hours of permission",
      type: "Permission",
      fromDate: "22/08/2025",
      toDate: "22/08/2025",
      days: "0",
      permissionTime: "2 h: 0 min",
      status: "Pending",
    },
    {
      sno: 7,
      remarks: "Leave for family function",
      type: "Leave",
      fromDate: "21/08/2025",
      toDate: "21/08/2025",
      days: "1",
      permissionTime: "N/A",
      status: "Pending",
    },
    {
      sno: 8,
      remarks: "3 hours permission - Family function",
      type: "Permission",
      fromDate: "20/08/2025",
      toDate: "20/08/2025",
      days: "0",
      permissionTime: "3 h: 0 min",
      status: "Pending",
    },
    {
      sno: 9,
      remarks: "Going to post office - need 20 mins permission",
      type: "Permission",
      fromDate: "18/08/2025",
      toDate: "18/08/2025",
      days: "0",
      permissionTime: "0 h: 18 min",
      status: "Pending",
    },
    {
      sno: 10,
      remarks: "Need an hour permission - personal work - granite shop",
      type: "Permission",
      fromDate: "16/08/2025",
      toDate: "16/08/2025",
      days: "0",
      permissionTime: "1 h: 0 min",
      status: "Pending",
    },
  ];

  const filteredData = leaveData.filter((item) => {
    const matchesFilter = activeFilter === "All" || item.type === activeFilter;
    const matchesSearch =
      item.remarks.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.status.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <PageContainer>
      <Header>
        <Title>MY LEAVE AND PERMISSION</Title>
        <AddButton>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            viewBox="0 0 16 16"
          >
            <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z" />
          </svg>
          Add Leave Pass
        </AddButton>
      </Header>

      <FilterContainer>
        <FilterButton
          active={activeFilter === "All"}
          onClick={() => setActiveFilter("All")}
        >
          All{" "}
          <span
            style={{
              marginLeft: "5px",
              backgroundColor: "#0056b3",
              borderRadius: "50%",
              padding: "2px 7px",
              fontSize: "12px",
            }}
          >
            {leaveData.length}
          </span>
        </FilterButton>
        <FilterButton
          active={activeFilter === "Uninformed"}
          onClick={() => setActiveFilter("Uninformed")}
        >
          Uninformed{" "}
          <span
            style={{
              marginLeft: "5px",
              backgroundColor: "#0056b3",
              borderRadius: "50%",
              padding: "2px 7px",
              fontSize: "12px",
            }}
          >
            0
          </span>
        </FilterButton>
        <FilterButton
          active={activeFilter === "Week off"}
          onClick={() => setActiveFilter("Week off")}
        >
          Week off{" "}
          <span
            style={{
              marginLeft: "5px",
              backgroundColor: "#0056b3",
              borderRadius: "50%",
              padding: "2px 7px",
              fontSize: "12px",
            }}
          >
            0
          </span>
        </FilterButton>
      </FilterContainer>

      <SearchContainer>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span>Show</span>
          <select
            style={{
              padding: "8px",
              borderRadius: "5px",
              border: "1px solid #ced4da",
            }}
          >
            <option>10</option>
            <option>25</option>
            <option>50</option>
          </select>
          <span>entries</span>
        </div>
        <div>
          <span>Search: </span>
          <SearchInput
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </SearchContainer>

      <TableContainer>
        <StyledTable>
          <thead>
            <tr>
              <th>S.No</th>
              <th>Remarks</th>
              <th>Type</th>
              <th>From Date</th>
              <th>To Date</th>
              <th>Days</th>
              <th>Permission Time</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((item) => (
                <tr key={item.sno}>
                  <td>{item.sno}</td>
                  <td>{item.remarks}</td>
                  <td>{item.type}</td>
                  <td>{item.fromDate}</td>
                  <td>{item.toDate}</td>
                  <td>{item.days}</td>
                  <td>{item.permissionTime}</td>
                  <td>{item.status}</td>
                  <td>
                    <ActionButton>View</ActionButton>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" style={{ textAlign: "center" }}>
                  No data available in table
                </td>
              </tr>
            )}
          </tbody>
        </StyledTable>
        <PaginationContainer>
          <span>
            Showing 1 to {filteredData.length} of {leaveData.length} entries
          </span>
          <div>
            <PaginationButton disabled>Previous</PaginationButton>
            <PaginationButton active>1</PaginationButton>
            <PaginationButton>2</PaginationButton>
            <PaginationButton>3</PaginationButton>
            <PaginationButton>Next</PaginationButton>
          </div>
        </PaginationContainer>
      </TableContainer>
    </PageContainer>
  );
};

export default MyLeaveAndPermission;
