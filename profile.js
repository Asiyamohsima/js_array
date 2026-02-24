const users = [
   { firstName: "Ali", lastName: "Khan" },
  { firstName: "Sara", lastName: "Ahmed" }
 ];
 const updatedusers=users.map(users=>({
    ...users,
    fullName:`${users.firstName} ${users.lastName}`
 }));

console.log(updatedusers);