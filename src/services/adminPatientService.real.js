import axios from "axios";

const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080",
  timeout: 15000,
});

// contoh: GET /patients
export async function getPatients() {
  const { data } = await http.get("/patients");
  return data;
}

// contoh: GET /patients/by-identity/{identityNo}
export async function getPatientByIdentity(identityNo) {
  const { data } = await http.get(`/patients/by-identity/${encodeURIComponent(identityNo)}`);
  return data; // null kalau tidak ada (tergantung backend)
}

// contoh: POST /patients (multipart kalau ada foto)
export async function createPatient(payload) {
  const fd = new FormData();
  fd.append("name", payload.name);
  fd.append("identityNo", payload.identityNo);
  fd.append("birthDate", payload.birthDate);
  fd.append("address", payload.address || "");
  fd.append("phone", payload.phone || "");
  if (payload.photoFile) fd.append("photo", payload.photoFile);

  const { data } = await http.post("/patients", fd, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}

// contoh: PUT /patients/by-identity/{identityNo}
export async function updatePatientByIdentity(identityNo, payload) {
  const fd = new FormData();
  fd.append("name", payload.name);
  fd.append("birthDate", payload.birthDate || "");
  fd.append("address", payload.address || "");
  fd.append("phone", payload.phone || "");
  if (payload.photoFile) fd.append("photo", payload.photoFile);

  const { data } = await http.put(`/patients/by-identity/${encodeURIComponent(identityNo)}`, fd, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}

// contoh: DELETE /patients/by-identity/{identityNo}
export async function deletePatientByIdentity(identityNo) {
  await http.delete(`/patients/by-identity/${encodeURIComponent(identityNo)}`);
  return true;
}
