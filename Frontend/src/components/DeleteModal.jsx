import { Modal, Button } from "react-bootstrap";

export default function DeleteModal({
  show,
  handleClose,
  handleDelete,
  employee,
}) {
  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Delete Employee</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        Are you sure you want to delete
        <strong> {employee?.name}</strong> ?
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Cancel
        </Button>

        <Button
          variant="danger"
          onClick={() => handleDelete(employee._id)}
        >
          Delete
        </Button>
      </Modal.Footer>
    </Modal>
  );
}