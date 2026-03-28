import React from "react";
import { toggleEmployeeStatus } from "../../redux/slice/empmanageSlice";
import { useDispatch } from "react-redux";

const Table = ({ data }) => {
    const dispatch = useDispatch()
  return (
    <div className="table-responsive">
      <table className="table custom-table align-middle">
        <thead>
          <tr>
            <th>SLNo</th>
            <th>Employee ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Created</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {data?.length > 0 ? (
            data.map((item, index) => (
              <tr key={item._id}>
                <td>{index + 1}</td>

                <td className="fw-semibold text-primary">{item.employeeId}</td>

                <td>{item.name}</td>

                <td>{item.email}</td>

                {/* ✅ Status Badge */}
                <td>
                  <span
                    className={`status-badge ${
                      item.status === "active" ? "active" : "inactive"
                    }`}
                  >
                    {item.status === "active" ? "Active" : "Deactive"}
                  </span>
                </td>

                {/* ✅ Created Date */}
                <td>{new Date(item.createdAt).toLocaleDateString()}</td>

                {/* ✅ Toggle Action */}
                <td>
                  <div className="form-check form-switch">
                    <input
                      className="form-check-input custom-toggle"
                      type="checkbox"
                      checked={item.status === "active"}
                      onChange={() => dispatch(toggleEmployeeStatus(item._id))}
                    />
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center py-4">
                No Employees Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
