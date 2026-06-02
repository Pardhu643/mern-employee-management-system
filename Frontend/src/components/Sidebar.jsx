import {
  FaHome,
  FaUsers,
  FaChartBar,
  FaCog,
} from "react-icons/fa";

import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h3>EMS</h3>

      <ul>
        <li>
          <NavLink to="/">
            <FaHome /> Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink to="/employees">
            <FaUsers /> Employees
          </NavLink>
        </li>

        <li>
          <NavLink to="/reports">
            <FaChartBar /> Reports
          </NavLink>
        </li>

        <li>
          <NavLink to="/settings">
            <FaCog /> Settings
          </NavLink>
        </li>
      </ul>
    </div>
  );
}