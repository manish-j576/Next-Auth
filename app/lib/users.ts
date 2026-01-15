const users = [
  {
    id: 1,
    name: "Manish Joshi",
    email: "manish@example.com",
    password : "manish",
    role: "admin",
  },
  {
    id: 2,
    name : "Ritik joshi",
    email: "ritik@example.com",
    password : "ritik",
    role: "user",
  },
];

export const getUser = ((email : string) => {
  console.log("email is " + email);
  const foundUser = users.find((user) => user.email === email);
  console.log(foundUser)
  return foundUser
});