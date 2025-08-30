import fs from "fs";

let username = "coalition";
let password = "skills-test";

let auth = Buffer.from(`${username}:${password}`).toString("base64");

fetch("https://fedskillstest.coalitiontechnologies.workers.dev", {
  headers: {
    Authorization: `Basic ${auth}`,
  },
})
  .then((response) => {
    if (!response.ok) throw response;
    return response.json();
  })
  .then((data) => {
    // Save the full dataset
    const allData = JSON.stringify(data, null, 2);
    fs.writeFileSync("patients.json", allData);

    // Save Jessica Taylor's profile only
    let jessica = data.find((user) => user.name === "Jessica Taylor");
    const jessicaData = JSON.stringify(jessica, null, 2);
    fs.writeFileSync("jessica-taylor.json", jessicaData);

    console.log("✅ Saved patients.json and jessica-taylor.json");
  })
  .catch((error) => console.error("Error fetching data:", error));
