import React, { useState } from "react";
import MyAttendance from "./components/MyAttendance";
import StaffAttendance from "./components/StaffAttendance";
import ManPage from "./components/ManPage";
import MyLeaveAndPermission from "./components/MyLeaveAndPermission";
import AttendanceRegularization from "./components/AttendanceRegularization";
import "./App.css";

function App() {
  const [selectedComponent, setSelectedComponent] = useState(null);

  const renderComponent = () => {
    switch (selectedComponent) {
      case "MyAttendance":
        return <MyAttendance />;
      case "StaffAttendance":
        return <StaffAttendance />;
      case "MyLeaveAndPermission":
        return <MyLeaveAndPermission />;
      case "AttendanceRegularization":
        return <AttendanceRegularization />;
      default:
        return <ManPage onSelectComponent={setSelectedComponent} />;
    }
  };

  return <div className="App">{renderComponent()}</div>;
}

export default App;
