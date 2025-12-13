// src/services/adminPatientService.js
// Mock CRUD pasien pakai localStorage (buat demo / UI dev)

const KEY = "patients_v1";

function loadAll() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

function saveAll(list) {
  localStorage.setItem(KEY, JSON.stringify(list));
}

function normalizePatient(p) {
  return {
    name: (p.name || "").trim(),
    identityNo: (p.identityNo || "").trim(),
    birthDate: p.birthDate || "",
    address: p.address || "",
    phone: p.phone || "",
    // simpan foto sebagai object ringan (nama file + preview url)
    photoName: p.photoFile?.name || "",
    photoPreviewUrl: p.photoFile ? URL.createObjectURL(p.photoFile) : "",
    createdAt: p.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export async function getPatients() {
  return loadAll();
}

export async function getPatientByIdentity(identityNo) {
  const list = loadAll();
  return list.find((x) => x.identityNo === String(identityNo).trim()) || null;
}

export async function createPatient(payload) {
  const p = normalizePatient(payload);

  if (!p.name) throw new Error("Nama wajib diisi.");
  if (!p.identityNo) throw new Error("No Identitas wajib diisi.");

  const list = loadAll();
  const exists = list.some((x) => x.identityNo === p.identityNo);
  if (exists) throw new Error("No Identitas sudah terdaftar.");

  list.unshift(p);
  saveAll(list);
  return p;
}

export async function updatePatientByIdentity(identityNo, payload) {
  const id = String(identityNo).trim();
  const list = loadAll();
  const idx = list.findIndex((x) => x.identityNo === id);
  if (idx === -1) throw new Error("Pasien tidak ditemukan.");

  const current = list[idx];
  const next = normalizePatient({ ...current, ...payload, identityNo: current.identityNo });

  // kalau user upload foto baru, preview url lama sebaiknya dibuang
  if (current.photoPreviewUrl && payload.photoFile) {
    try { URL.revokeObjectURL(current.photoPreviewUrl); } catch {}
  }

  list[idx] = next;
  saveAll(list);
  return next;
}

export async function deletePatientByIdentity(identityNo) {
  const id = String(identityNo).trim();
  const list = loadAll();
  const target = list.find((x) => x.identityNo === id);

  const next = list.filter((x) => x.identityNo !== id);
  if (next.length === list.length) throw new Error("Pasien tidak ditemukan.");

  // revoke preview url
  if (target?.photoPreviewUrl) {
    try { URL.revokeObjectURL(target.photoPreviewUrl); } catch {}
  }

  saveAll(next);
  return true;
}
