import api from "./api";

export const createComplaintApi = async (formData) => {
  const { data } = await api.post("/complaints", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
};

export const listComplaintsApi = async (params) => {
  const { data } = await api.get("/complaints", { params });
  return data;
};

export const updateComplaintStatusApi = async (id, status) => {
  const { data } = await api.patch(`/complaints/${id}/status`, { status });
  return data;
};

export const deleteComplaintApi = async (id) => {
  const { data } = await api.delete(`/complaints/${id}`);
  return data;
};
