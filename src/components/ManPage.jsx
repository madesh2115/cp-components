import React from "react";
import styled from "styled-components";

const PageContainer = styled.div`
  padding: 20px;
  background-color: #f8f9fa;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  @media (max-width: 768px) {
    padding: 10px;
  }
`;

const Title = styled.h1`
  color: #343a40;
  margin-bottom: 30px;
  font-size: 2.5rem;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 2rem;
    margin-bottom: 20px;
  }
`;

const ComponentList = styled.ul`
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 15px;
  width: 100%;
  max-width: 400px;

  @media (max-width: 768px) {
    max-width: 100%;
    padding: 0 10px;
  }
`;

const ComponentListItem = styled.li`
  width: 100%;
`;

const ComponentButton = styled.button`
  background-color: #007bff;
  color: white;
  border: none;
  padding: 15px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 18px;
  width: 100%;
  text-align: center;
  transition: background-color 0.3s ease, transform 0.2s ease,
    box-shadow 0.3s ease;

  &:hover {
    background-color: #0056b3;
    transform: translateY(-3px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  }

  &:active {
    transform: translateY(0);
    box-shadow: none;
  }

  @media (max-width: 768px) {
    font-size: 16px;
    padding: 12px 15px;
  }
`;

const ManPage = ({ onSelectComponent }) => {
  const components = [
    { name: "MyAttendance", title: "My Attendance" },
    { name: "StaffAttendance", title: "Staff Attendance" },
    { name: "MyLeaveAndPermission", title: "My Leave and Permission" },
    { name: "AttendanceRegularization", title: "Attendance Regularization" },
  ];

  return (
    <PageContainer>
      <Title>Available Components</Title>
      <ComponentList>
        {components.map((component) => (
          <ComponentListItem key={component.name}>
            <ComponentButton onClick={() => onSelectComponent(component.name)}>
              {component.title}
            </ComponentButton>
          </ComponentListItem>
        ))}
      </ComponentList>
    </PageContainer>
  );
};

export default ManPage;
