import React from "react";
import { Modal, Button, Form, InputGroup, Spinner } from "react-bootstrap";
import { FaUser, FaEnvelope } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { createEmployee } from "../../redux/slice/empmanageSlice";

const CreateEmployeeModal = ({ show, handleClose }) => {
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = (data) => {
    dispatch(createEmployee(data))
      .unwrap()
      .then(() => {
        alert("employe create successfully");
        reset();
        handleClose(); // ✅ modal close
      })
      .catch((err) => {
        alert("faild to send data");
        console.log(err);
      });
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Create Employee</Modal.Title>
      </Modal.Header>

      <Form onSubmit={handleSubmit(onSubmit)}>
        <Modal.Body>
          {/* Name */}
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>

            <InputGroup>
              <InputGroup.Text>
                <FaUser />
              </InputGroup.Text>

              <Form.Control
                type="text"
                placeholder="Enter name"
                {...register("name", {
                  required: "Name is required",
                })}
              />
            </InputGroup>

            {errors.name && (
              <small className="text-danger">{errors.name.message}</small>
            )}
          </Form.Group>

          {/* Email */}
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>

            <InputGroup>
              <InputGroup.Text>
                <FaEnvelope />
              </InputGroup.Text>

              <Form.Control
                type="email"
                placeholder="Enter email"
                {...register("email", {
                  required: "Email is required",
                })}
              />
            </InputGroup>

            {errors.email && (
              <small className="text-danger">{errors.email.message}</small>
            )}
          </Form.Group>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="d-flex align-items-center gap-2"
          >
            {isSubmitting && <Spinner animation="border" size="sm" />}
            {isSubmitting ? "Creating..." : "Create"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default CreateEmployeeModal;
