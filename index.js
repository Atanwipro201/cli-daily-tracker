import fs from "fs";
import readline from "node:readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
// Read file asynchronously with callback
const data = JSON.parse(fs.readFileSync("./habits.json", "utf8"));
data.habits.forEach((e, x) => {
  console.log("element number : ", x, " habit: ", e.name);
  x++;
});
function format(date) {
  var d = date.getDate();
  var m = date.getMonth() + 1;
  var y = date.getFullYear();
  return "" + y + "-" + (m <= 9 ? "0" + m : m) + "-" + (d <= 9 ? "0" + d : d);
}

rl.question(`which habit did you do? : `, (num) => {
  num = parseInt(num);
  num = num;
  var date = new Date();
  var date = format(date);
  console.log("its :", date);
  console.log("you want to", data.habits[num].name);
  if (!data.habits[num].date.includes(date)) {
    data.habits[num].date.push(date);
  }
  console.log(data.habits[0].date);
  fs.writeFileSync("./habits.json", JSON.stringify(data));
  rl.close();
});
