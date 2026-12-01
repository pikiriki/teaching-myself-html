console.log("3. main.js (defer): the button exists?", document.querySelector("#greet-button") !== null);

const button = document.querySelector("#greet-button");
const greeting = document.querySelector("#greeting");

button.addEventListener("click", () => {
  greeting.textContent = "Hello! JavaScript changed this text.";
});
