export const getCluttersAdminToken = () => {
  const token = localStorage.getItem("clutterAdminToken");
  return token;
};

export const setCluttersAdminToken = (token) => {
  localStorage.setItem("clutterAdminToken", token);
};

export const removeCluttersAdminToken = () => {
  localStorage.removeItem("clutterAdminToken");
};
