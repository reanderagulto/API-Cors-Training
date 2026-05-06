fetch("http://localhost:3000/data", {
  credentials: "include",
})
  .then((res) => res.json())
  .then((data) => {
    console.log(data);
  });
