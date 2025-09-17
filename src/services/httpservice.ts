
import axios from "axios";

const API_BASE_URL = "http://127.0.0.1:8000/api/"; 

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


interface AddUserResponse {
  message: string;
  userId?: string;
}

interface AddStationResponse {
  message: string;
  stationId?: string;
}

interface LoginResponse {
  token: string;
  user: { id: string; username: string };
}


interface UploadResponse {
  message: string;
  fileUrl?: string;
}


export const login = async (username: string, password: string) => {
  const response = await api.post<any>("auth/login/", {
    username,
    password
  });
  const { access, refresh} = response.data;

  // Store tokens immediately
  localStorage.setItem("authToken", access);
  localStorage.setItem("refreshToken", refresh);
  
 
  
  


  return { access, refresh };
 
  //return response;
};


export const logout = () => {
  localStorage.removeItem("authToken");
};


export const addUser = async (
  username: string,
  organization: string,
  password: string,
  station: string,
  stationCode: string
): Promise<AddUserResponse> => {
  const response = await api.post<AddUserResponse>("meterdata/register/", {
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



export const uploadFile = async (
  //station: string,
  stationCode: string,
  fileType: string,
  dateRange: string,
  file: File
): Promise<UploadResponse> => {
  const formData = new FormData();
  // formData.append("station", station);
  formData.append("station_code", stationCode);
  formData.append("fileType", fileType);
  formData.append("dateRange", dateRange);
  formData.append("file", file);

  const response = await api.post<UploadResponse>("meterdata/upload/", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return response.data;
};


export const getMyStation = async () => {
  const response = await api.get("meterdata/my-station/");
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await api.get("auth/me/");
  console.log("getCurrentUser response:", response.data);
  return response.data;
};




