const xhr = new XMLHttpRequest();

xhr.addEventListener("load", () => {
  console.log(xhr.response); //comes back as a string
});

xhr.open("GET", "https://supersimplebackend.dev");
xhr.send();
