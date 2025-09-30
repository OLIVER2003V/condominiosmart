// src/api/face.js
import api from "./auth"; // axios ya configurado con baseURL y token

async function postMultipart(path, fields) {
  const fd = new FormData();
  Object.entries(fields).forEach(([k, v]) => fd.append(k, v));
  const { data } = await api.post(path.replace(/^\/+/, ""), fd, {
    headers: { "Content-Type": "multipart/form-data" }, // boundary lo pone el browser
  });
  return data;
}

export function faceRegister({ kind, obj_id, file }) {
  // paths relativos a /api/
  return postMultipart("face/register-aws/", { kind, obj_id, image: file });
}

export function faceIdentify({ camera_id, file }) {
  return postMultipart("face/identify-and-log-aws/", { camera_id, image: file });
}
