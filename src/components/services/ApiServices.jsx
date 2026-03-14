import axios from "axios";

export const BASE_URL = "http://localhost:5000/api/";

class ApiServices{
    async addDoctor(data) {
    const response = await axios.post(BASE_URL + "doctor/add-doctor", data);
    return response.data;
  }

  async getDoctors() {
  const response = await axios.post(BASE_URL + "doctor/doctors");
  return response.data;
}

async updateDoctor(data) {
  const response = await axios.post(BASE_URL + "doctor/updateDoctor", data);
  return response.data;
}

async deleteDoctor(data) {
  const response = await axios.post(BASE_URL + "doctor/deleteDoctor", data);
  return response.data;
}

}


export default new ApiServices();