import axios from "axios";

const URL_API_CUSTOMER = "http://localhost:8080/customer";
const URL_API_SAVE = "http://localhost:8080/save";
const URL_API_DELETE = "http://localhost:8080/delete/{id}";

class ServiceCustomer {
  getDataCustomer() {
    return axios.get(URL_API_CUSTOMER);
  }

  addCustomer(customer) {
    return axios.post(URL_API_SAVE, customer);
  }

  deleteCustomer(customer) {
    return axios.delete(URL_API_DELETE, customer);
  }
}
export default new ServiceCustomer();
