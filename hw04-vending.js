const code = "";
const money =3;
let product;
let price;
const upperCode = code.toUpperCase();


//1, 3
if (code ==="") {
    console.log("Enter a code");
} else if (upperCode === "A1"|| upperCode ==="A2"|| upperCode ==="B1" || upperCode ==="C1" || upperCode ==="C2")
 {
    switch (code.toUpperCase()) {
    case "A1":
    case "A2":
        product = "water";
        price = 1;
        break;
    case "B1":
        product = "Juice";
        price =2.5;
        break;
    case "C1":
    case "C2":
        product = "Chocolate";
        price =3;
        break;
}
let change = money - price;
if (money >= price) {
    console.log(`Here is your ${product}`);
  if (change >0) {
    console.log(`Change : ${change} GEL`)
  }
} else {
     console.log(`Not enough money: add ${Math.abs(change)} GEL`);
}
} else {
    console.log("Invalid code");
}




