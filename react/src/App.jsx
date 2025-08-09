/* eslint-disable no-unused-vars */
import React, { Component } from "react";
import ServiceCustomer from "./service/ServiceCustomer.js";
import { Navbar } from "./pages/layout.jsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSquarePen, faTrashCan } from "@fortawesome/free-solid-svg-icons";
import { Modal } from "bootstrap";
import { Button } from "bootstrap";
import { Form } from "bootstrap";

class DataCustomer extends Component {
  constructor(props) {
    super(props);
    this.state = {
      dataCustomer: [],
      error: null,
      customerData: {
        firstname: "",
        lastname: "",
        email: "",
        password: "",
        address: "",
      },
      show: false,
    };
  }

  componentDidMount() {
    this.fetchData();
  }

  fetchData = () => {
    ServiceCustomer.getDataCustomer()
      .then((res) => {
        this.setState({ dataCustomer: res.data });
      })
      .catch((error) => {
        this.setState({ error: error.message });
        console.error("Error fetching data:", error);
      });
  };

  handleInputChange = (e) => {
    const { name, value } = e.target;
    this.setState((prevState) => ({
      customerData: { ...prevState.customerData, [name]: value },
    }));
  };

  // handleClose = () => {
  //   document.body.removeAttribute("style");
  // };

  handleSubmit = async (e) => {
    e.preventDefault();
    const { customerData } = this.state;

    try {
      await ServiceCustomer.addCustomer(customerData);
      this.setState({
        customerData: { firstname: "", lastname: "", email: "", password: "", address: "" },

        show: false,
      });

      this.fetchData();
    } catch (error) {
      console.error("Error adding customer:", error);
    }
  };

  handleClose = () => this.setState(false);
  handleShow = () => this.setState(true);

  render() {
    const { dataCustomer, error, customerData } = this.state;

    return (
      <>
        <Navbar />
        <br />
        <br />
        <div className="container">
          <Button variant="primary" onClick={this.handleShow}>
            Tambah Customer
          </Button>
          <br />
          <br />
          {error && <p className="text-danger">{error}</p>}
          <table className="table">
            <thead className="table-light table-bordered border-dark">
              <tr>
                <th>Id</th>
                <th>Alamat</th>
                <th>Email</th>
                <th>Nama Depan</th>
                <th>Nama Belakang</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {dataCustomer.length > 0 ? (
                dataCustomer.map((cus, index) => (
                  <tr key={cus.id || index}>
                    <td>{cus.id}</td>
                    <td>{cus.address}</td>
                    <td>{cus.email}</td>
                    <td>{cus.firstname}</td>
                    <td>{cus.lastname}</td>
                    <td>
                      <div className="d-flex">
                        <a href="#">
                          <FontAwesomeIcon icon={faSquarePen} size="2x" className="me-3" />
                        </a>
                        <a href="#">
                          <FontAwesomeIcon icon={faTrashCan} size="2x" className="text-danger" />
                        </a>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center">
                    Tidak ada data
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {/* Modal */}
        {/* <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
          <div className="modal-dialog modal-xl">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="exampleModalLabel">
                  Create Customer
                </h5>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <form onSubmit={this.handleSubmit}>
                <div className="modal-body">
                  <div className="row">
                    <div className="col">
                      <div className="mb-3">
                        <label htmlFor="firstname" className="col-form-label">
                          Nama Depan
                        </label>
                        <input type="text" id="firstname" className="form-control" value={customerData.firstname} name="firstname" onChange={this.handleInputChange} required />
                      </div>
                      <div className="mb-3">
                        <label htmlFor="email" className="col-form-label">
                          Email
                        </label>
                        <input type="email" id="email" className="form-control" value={customerData.email} name="email" onChange={this.handleInputChange} required />
                      </div>
                    </div>
                    <div className="col">
                      <div className="mb-3">
                        <label htmlFor="lastname" className="col-form-label">
                          Nama Belakang
                        </label>
                        <input type="text" id="lastname" className="form-control" value={customerData.lastname} name="lastname" onChange={this.handleInputChange} required />
                      </div>
                      <div className="mb-3">
                        <label htmlFor="password" className="col-form-label">
                          Password
                        </label>
                        <input type="password" id="password" className="form-control" value={customerData.password} name="password" onChange={this.handleInputChange} required />
                      </div>
                    </div>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="address" className="col-form-label">
                      Alamat
                    </label>
                    <textarea className="form-control" id="address" value={customerData.address} name="address" onChange={this.handleInputChange} required></textarea>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
                    Close
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    onClick={() => {
                      document.body.style.cssText = "visible !important";
                    }}
                  >
                    Save
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div> */}

        <Modal show={this.state.show} onHide={this.handleClose}>
          <Modal.Header closeButton>
            <Modal.Title>Modal heading</Modal.Title>
          </Modal.Header>
          <Form onSubmit={this.handleSubmit}>
            <Modal.Body>
              <Form.Group className="mb-3" controlId="formFirstName">
                <Form.Label>Nama Depan</Form.Label>
                <Form.Control type="text" placeholder="Masukkan Nama Depan" name="firstname" value={this.state.customerData.firstname} onChange={this.handleInputChange} required />
              </Form.Group>
              <Form.Group className="mb-3" controlId="formLastName">
                <Form.Label>Nama Belakang</Form.Label>
                <Form.Control type="text" placeholder="Masukkan Nama Belakang" name="lastname" value={this.state.customerData.lastname} onChange={this.handleInputChange} required />
              </Form.Group>
              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Label>Email address</Form.Label>
                <Form.Control type="email" placeholder="name@example.com" name="email" value={this.state.customerData.email} onChange={this.handleInputChange} autoFocus required />
              </Form.Group>
              <Form.Group className="mb-3" controlId="formPassword">
                <Form.Label>Password</Form.Label>
                <Form.Control type="password" placeholder="Masukkan Password" name="password" value={this.state.customerData.password} onChange={this.handleInputChange} required />
              </Form.Group>
              <Form.Group className="mb-3" controlId="formAddress">
                <Form.Label>Alamat</Form.Label>
                <Form.Control as="textarea" rows={3} placeholder="Masukkan Alamat" name="address" value={this.state.customerData.address} onChange={this.handleInputChange} required />
              </Form.Group>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={this.handleClose}>
                Close
              </Button>
              <Button variant="primary" type="submit">
                Save Changes
              </Button>
            </Modal.Footer>
          </Form>
        </Modal>
      </>
    );
  }
}

export default DataCustomer;
