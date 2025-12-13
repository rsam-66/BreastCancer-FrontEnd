// src/services/adminPatientApi.js
// UI hanya boleh panggil fungsi dari file ini (GATEWAY)

let implPromise = null;

function getMode() {
  const mode = import.meta.env.VITE_PATIENT_API_MODE;

  // fallback aman
  if (mode !== "real" && mode !== "mock") {
    console.warn(
      "[adminPatientApi] VITE_PATIENT_API_MODE invalid or missing. Fallback to 'mock'."
    );
    return "mock";
  }

  return mode;
}

async function getImpl() {
  if (!implPromise) {
    const mode = getMode();

    implPromise =
      mode === "real"
        ? import("./adminPatientService.real.js")
        : import("./adminPatientService.mock.js");
  }
  return implPromise;
}

/* =========================
   PUBLIC API (DIPAKAI UI)
   ========================= */

export async function getPatients() {
  const impl = await getImpl();
  return impl.getPatients();
}

export async function getPatientByIdentity(identityNo) {
  const impl = await getImpl();
  return impl.getPatientByIdentity(identityNo);
}

export async function createPatient(payload) {
  const impl = await getImpl();
  return impl.createPatient(payload);
}

export async function updatePatientByIdentity(identityNo, payload) {
  const impl = await getImpl();
  return impl.updatePatientByIdentity(identityNo, payload);
}

export async function deletePatientByIdentity(identityNo) {
  const impl = await getImpl();
  return impl.deletePatientByIdentity(identityNo);
}
