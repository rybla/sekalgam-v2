import path from "path";

console.log(JSON.stringify(import.meta, null, 4));
console.log(path.resolve(import.meta.dirname, "../../../frontend/dist"));
console.log(path.resolve(import.meta.dirname, "../../frontend/dist"));
