export const TEST = "variable";

// this function is used to store data in localstorage
export const toLocalStore = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const getItemFromStore = (key) => {
  return JSON.parse(localStorage.getItem(key) || "");
};
