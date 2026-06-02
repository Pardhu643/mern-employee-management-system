import { Form } from "react-bootstrap";

export default function SearchBar({
  searchTerm,
  setSearchTerm,
}) {
  return (
    <Form.Control
      type="text"
      placeholder="Search employee..."
      value={searchTerm}
      onChange={(e) =>
        setSearchTerm(e.target.value)
      }
    />
  );
}