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

const ButtonContainer = styled.div`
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

  svg {
    margin-right: 8px;
  }

  @media (max-width: 768px) {
    width: 100%;
    justify-content: center;
  }
`;

const SearchContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    justify-content: flex-start;
    width: 100%;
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

const StatusBadge = styled.span`
  background-color: ${(props) => {
    switch (props.status) {
      case "Pending For Request":
        return "#ffc107";
      case "Approved":
        return "#28a745";
      default:
        return "#6c757d";
    }
  }};
  color: white;
  padding: 5px 10px;
  border-radius: 5px;
  font-size: 12px;
`;

const TableActionButton = styled.button`
  background-color: ${(props) => {
    switch (props.type) {
      case "view":
        return "#6c757d";
      case "edit":
        return "#007bff";
      case "delete":
        return "#dc3545";
      default:
        return "#6c757d";
    }
  }};
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  margin-right: 5px;
  transition: background-color 0.3s ease, transform 0.2s ease;

  &:hover {
    opacity: 0.9;
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
`;

const AttendanceRegularization = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const attendanceData = [
    {
      sno: 1,
      requestID: 807,
      requestDate: "14-09-2025",
      attendanceDate: "13-09-2025",
      requestType: "Clock Out",
      reason: "Missed by mistake",
      status: "Pending For Request",
    },
    {
      sno: 2,
      requestID: 785,
      requestDate: "12-09-2025",
      attendanceDate: "11-09-2025",
      requestType: "Clock Out",
      reason: "Missed by mistake",
      status: "Approved",
    },
    {
      sno: 3,
      requestID: 630,
      requestDate: "22-08-2025",
      attendanceDate: "21-08-2025",
      requestType: "Clock Out",
      reason:
        "Technical issue (Someone logged into my login hence it captured attendance. This is unique case. Need to handle later. For now, just marking the same time as exit)",
      status: "Approved",
    },
    {
      sno: 4,
      requestID: 498,
      requestDate: "07-08-2025",
      attendanceDate: "06-08-2025",
      requestType: "Clock Out",
      reason: "Technical issue (Entry by 9.40 and exit by 8 p.m)",
      status: "Approved",
    },
    {
      sno: 5,
      requestID: 492,
      requestDate: "06-08-2025",
      attendanceDate: "05-08-2025",
      requestType: "Clock Out",
      reason: "Missed by mistake",
      status: "Approved",
    },
    {
      sno: 6,
      requestID: 410,
      requestDate: "22-07-2025",
      attendanceDate: "21-07-2025",
      requestType: "Clock Out",
      reason: "Missed by mistake",
      status: "Approved",
    },
    {
      sno: 7,
      requestID: 380,
      requestDate: "20-07-2025",
      attendanceDate: "19-07-2025",
      requestType: "Clock Out",
      reason: "Missed by mistake",
      status: "Approved",
    },
    {
      sno: 8,
      requestID: 306,
      requestDate: "04-07-2025",
      attendanceDate: "03-07-2025",
      requestType: "Clock Out",
      reason: "Technical issue (Looks like auto clock out dint triggered)",
      status: "Approved",
    },
    {
      sno: 9,
      requestID: 129,
      requestDate: "30-05-2025",
      attendanceDate: "29-05-2025",
      requestType: "Clock Out",
      reason:
        "Technical issue (It triggered auto clock out - but it is not showing up in the page)",
      status: "Approved",
    },
  ];

  const filteredData = attendanceData.filter((item) => {
    const searchString =
      `${item.requestID} ${item.requestDate} ${item.attendanceDate} ${item.requestType} ${item.reason} ${item.status}`.toLowerCase();
    return searchString.includes(searchTerm.toLowerCase());
  });

  return (
    <PageContainer>
      <Header>
        <Title>Attendance Regularization</Title>
        <ButtonContainer>
          <ActionButton>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              viewBox="0 0 16 16"
            >
              <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z" />
            </svg>
            Add
          </ActionButton>
          <ActionButton>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              viewBox="0 0 16 16"
            >
              <path d="M10.854 7.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7.5 9.793l2.646-2.647a.5.5 0 0 1 .708 0z" />
              <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5zM1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4H1z" />
            </svg>
            Manual Attendance
          </ActionButton>
        </ButtonContainer>
      </Header>

      <SearchContainer>
        <span>Search: </span>
        <SearchInput
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </SearchContainer>

      <TableContainer>
        <StyledTable>
          <thead>
            <tr>
              <th>S.No</th>
              <th>Request ID</th>
              <th>Request Date</th>
              <th>Attendance Date</th>
              <th>Request Type</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((item) => (
                <tr key={item.sno}>
                  <td>{item.sno}</td>
                  <td>{item.requestID}</td>
                  <td>{item.requestDate}</td>
                  <td>{item.attendanceDate}</td>
                  <td>{item.requestType}</td>
                  <td>{item.reason}</td>
                  <td>
                    <StatusBadge status={item.status}>
                      {item.status}
                    </StatusBadge>
                  </td>
                  <td>
                    <TableActionButton type="view">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                      >
                        <path d="M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z" />
                        <path d="M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8zm8 3.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" />
                      </svg>
                    </TableActionButton>
                    {item.status === "Pending For Request" && (
                      <>
                        <TableActionButton type="edit">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            fill="currentColor"
                            viewBox="0 0 16 16"
                          >
                            <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.121l6.118-6.118z" />
                          </svg>
                        </TableActionButton>
                        <TableActionButton type="delete">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            fill="currentColor"
                            viewBox="0 0 16 16"
                          >
                            <path d="M6.5 1a.5.5 0 0 0-.5.5v1A.5.5 0 0 0 6.5 3h3a.5.5 0 0 0 .5-.5v-1A.5.5 0 0 0 9.5 1h-3zm-2.5 0A1.5 1.5 0 0 1 6 0h4a1.5 1.5 0 0 1 1.5 1.5v1A1.5 1.5 0 0 1 10 3H6a1.5 1.5 0 0 1-1.5-1.5v-1zM11 2.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5zm-1.5 1.5a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5zM4.5 4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5zM2 4.5a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5zM3 14.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5z" />
                          </svg>
                        </TableActionButton>
                      </>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" style={{ textAlign: "center" }}>
                  No data available in table
                </td>
              </tr>
            )}
          </tbody>
        </StyledTable>
      </TableContainer>
    </PageContainer>
  );
};

export default AttendanceRegularization;
