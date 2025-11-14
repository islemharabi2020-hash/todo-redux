import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../redux/tasksSlice";
import { Modal, Button, Form } from "react-bootstrap";

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [showEdit, setShowEdit] = useState(false);
  const [newDescription, setNewDescription] = useState(task.description);

  const handleSave = () => {
    if(newDescription.trim() !== "") {
      dispatch(editTask({ id: task.id, newDescription }));
      setShowEdit(false);
    }
  };

  return (
    <>
      <div className="card mb-2 shadow-sm">
        <div className="card-body d-flex justify-content-between align-items-center">
          <div>
            <input
              type="checkbox"
              className="form-check-input me-2"
              checked={task.isDone}
              onChange={() => dispatch(toggleTask(task.id))}
            />
            <span className={task.isDone ? "text-decoration-line-through" : ""}>
              {task.description}
            </span>
          </div>
          <Button variant="secondary" size="sm" onClick={() => setShowEdit(true)}>Edit</Button>
        </div>
        <div className="card-footer text-muted">{task.date}</div>
      </div>

      {/* Modal Edit */}
      <Modal show={showEdit} onHide={() => setShowEdit(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Task</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group>
            <Form.Label>Description</Form.Label>
            <Form.Control
              type="text"
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEdit(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleSave}>Save Changes</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default Task;
