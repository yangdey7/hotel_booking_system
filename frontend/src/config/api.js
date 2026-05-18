const trimTrailingSlash = (value) => value.replace(/\/+$/, "");

export const getApiBaseUrl = () => {
  if (process.env.REACT_APP_API_URL) {
    return trimTrailingSlash(process.env.REACT_APP_API_URL);
  }

  if (process.env.REACT_APP_BACKEND_URL) {
    return `${trimTrailingSlash(process.env.REACT_APP_BACKEND_URL)}/api`;
  }

  return "http://localhost:8000/api";
};

export const getApiHost = () => getApiBaseUrl().replace(/\/api$/, "");
