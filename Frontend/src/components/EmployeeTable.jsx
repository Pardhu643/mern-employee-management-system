import { useState } from "react";
import {
  Table,
  Button,
  Row,
  Col,
} from "react-bootstrap";

import SearchBar from "./SearchBar";
import EmployeeFormModal from "./EmployeeFormModal";
import DeleteModal from "./DeleteModal";
import PaginationComponent from "./Pagination";

import {
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "../services/employeeService";

export default function EmployeeTable({
  employees,
  loadEmployees,
}) {
  const [showModal, setShowModal] =
    useState(false);

  const [showDeleteModal, setShowDeleteModal] =
    useState(false);

  const [selectedEmployee, setSelectedEmployee] =
    useState(null);

  const [searchTerm, setSearchTerm] =
    useState("");

  const [currentPage, setCurrentPage] =
    useState(1);

  const recordsPerPage = 5;

  const handleSave = async (
    employee
  ) => {
    try {
      if (selectedEmployee) {
        await updateEmployee(
          selectedEmployee._id,
          employee
        );
      } else {
        await createEmployee(
          employee
        );
      }

      setShowModal(false);
      setSelectedEmployee(
        null
      );

      loadEmployees();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (
    id
  ) => {
    try {
      await deleteEmployee(id);

      setShowDeleteModal(
        false
      );

      loadEmployees();
    } catch (error) {
      console.error(error);
    }
  };

  const filteredEmployees =
    employees.filter((emp) =>
      `${emp.name} ${emp.email} ${emp.department}`
        .toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        )
    );

  const totalPages =
    Math.ceil(
      filteredEmployees.length /
        recordsPerPage
    );

  const start =
    (currentPage - 1) *
    recordsPerPage;

  const currentEmployees =
    filteredEmployees.slice(
      start,
      start + recordsPerPage
    );

  return (
    <>
      <Row className="mb-3">
        <Col md={4}>
          <SearchBar
            searchTerm={
              searchTerm
            }
            setSearchTerm={
              setSearchTerm
            }
          />
        </Col>

        <Col
          md={8}
          className="text-end"
        >
          <Button
            onClick={() => {
              setSelectedEmployee(
                null
              );

              setShowModal(
                true
              );
            }}
          >
            Add Employee
          </Button>
        </Col>
      </Row>

      <Table
        striped
        bordered
        hover
        responsive
      >
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {currentEmployees.length >
          0 ? (
            currentEmployees.map(
              (emp) => (
                <tr
                  key={emp._id}
                >
                  <td>
                    {emp.name}
                  </td>

                  <td>
                    {emp.email}
                  </td>

                  <td>
                    {
                      emp.department
                    }
                  </td>

                  <td>
                    ₹ {emp.salary}
                  </td>

                  <td>
                    <Button
                      variant="warning"
                      size="sm"
                      className="me-2"
                      onClick={() => {
                        setSelectedEmployee(
                          emp
                        );

                        setShowModal(
                          true
                        );
                      }}
                    >
                      Edit
                    </Button>

                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => {
                        setSelectedEmployee(
                          emp
                        );

                        setShowDeleteModal(
                          true
                        );
                      }}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              )
            )
          ) : (
            <tr>
              <td
                colSpan="5"
                className="text-center"
              >
                No Employees
                Found
              </td>
            </tr>
          )}
        </tbody>
      </Table>

      <PaginationComponent
        currentPage={
          currentPage
        }
        totalPages={
          totalPages
        }
        setCurrentPage={
          setCurrentPage
        }
      />

      <EmployeeFormModal
        show={showModal}
        handleClose={() =>
          setShowModal(false)
        }
        handleSave={
          handleSave
        }
        selectedEmployee={
          selectedEmployee
        }
      />

      <DeleteModal
        show={
          showDeleteModal
        }
        handleClose={() =>
          setShowDeleteModal(
            false
          )
        }
        handleDelete={
          handleDelete
        }
        employee={
          selectedEmployee
        }
      />
    </>
  );
}