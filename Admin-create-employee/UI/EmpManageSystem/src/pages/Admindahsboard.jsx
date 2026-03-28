
import Sidebar from "../Components/Sidebar/Sidebard";
import Table from "../Components/Admintable/Table";
import { useDispatch, useSelector } from "react-redux";
import { getAllEmployees } from "../redux/slice/empmanageSlice";
import { useEffect, useState } from "react";
import CreateEmployeeModal from "../Components/Employemodal/CreateEmployeeModal";

const Dashboard = () => {
  const dispatch = useDispatch();
   const [show, setShow] = useState(false);
  const { employees, isLoading } = useSelector(
    (state) => state.emp
  );

  useEffect(() => {
    dispatch(getAllEmployees());
  }, [dispatch]);

  return (
    <div className="dashboard-container d-flex">
      <CreateEmployeeModal
        show={show}
        handleClose={() => setShow(false)}
      />
      {/* Sidebar */}
      <Sidebar openModal={() => setShow(true)}  />

      {/* Main Content */}
      <div className="main-content p-4">
        <h3 className="mb-4">All Employees</h3>

        <Table data={employees} />
      </div>
     
    </div>
  );
};

export default Dashboard;