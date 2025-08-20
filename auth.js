export const saveUser = (user) => {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
};

export const findUser = (email) => {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  return users.find((u) => u.email === email);
};

export const validateUser = (email, password) => {
  const user = findUser(email);
  return user && user.password === password ? user : null;
};
