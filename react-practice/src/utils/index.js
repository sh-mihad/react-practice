export function UpdateName(name) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (name === "sabbir") {
        resolve("Data successfully fetched");
      } else {
        reject("Error failed to fetch");
      }
    }, 2000);
  });
}
