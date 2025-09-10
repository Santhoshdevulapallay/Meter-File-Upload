
import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api/"; 

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});


api.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});



interface LoginResponse {
  token: string;
  user: { id: string; username: string };
}

export const login = async (username: string, password: string, captcha: string): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>("/login", {
    username,
    password,
    captcha,
  });

  
  localStorage.setItem("authToken", response.data.token);
  return response.data;
};

export const logout = () => {
  localStorage.removeItem("authToken");
};




interface AddUserResponse {
  message: string;
  userId?: string;
}

interface AddStationResponse {
  message: string;
  stationId?: string;
}

export const addUser = async (
  username: string,
  organization: string,
  password: string,
  station: string,
  stationCode: string
): Promise<AddUserResponse> => {
  const response = await api.post<AddUserResponse>("/users", {
    username,
    organization,
    password,
    station,
    stationCode,
  });
  return response.data;
};

export const addStation = async (
  stationName: string,
  stationCode: string,
  location: string
): Promise<AddStationResponse> => {
  const response = await api.post<AddStationResponse>("/stations", {
    stationName,
    stationCode,
    location,
  });
  return response.data;
};



interface UploadResponse {
  message: string;
  fileUrl?: string;
}

export const uploadFile = async (
  station: string,
  fileType: string,
  dateRange: string,
  file: File
): Promise<UploadResponse> => {
  const formData = new FormData();
  formData.append("station", station);
  formData.append("fileType", fileType);
  formData.append("dateRange", dateRange);
  formData.append("file", file);

  const response = await api.post<UploadResponse>("/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return response.data;
};
