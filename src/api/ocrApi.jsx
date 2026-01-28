import axios from "axios";

const BASE_URL = "http://localhost:8080/api/v1";

// upload + scan
export const uploadFile = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const res = await axios.post(`${BASE_URL}/upload`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data; // { id, fileName, content }
};

// search
export const searchDocs = async (keyword) => {
  const res = await axios.get(`${BASE_URL}/search`, {
    params: { keyword },
  });
  return res.data; // array
};

//update
export const updateDocument = async (doc) => {
  const res = await axios.put(
    `${BASE_URL}/document`,
    {
      id: doc.id,
      content: doc.content,
    },
    {
      headers: { "Content-Type": "application/json" },
    },
  );

  return res.data;
};

// export
export const exportTxt = (id) => {
  window.open(`${BASE_URL}/export/txt/${id}`, "_blank");
};

export const exportDocx = (id) => {
  window.open(`${BASE_URL}/export/docx/${id}`, "_blank");
};
