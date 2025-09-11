var intToRoman = function (num) {
  let output = "";
  let a = Math.floor(num / 1000);
  while (a !== 0) {
    output += "M";
    a--;
  }
  a = Math.floor((num % 1000) / 100);
  if (a === 9) {
    output += "CM";
  } else if (a >= 5) {
    output += "D";
    while (a !== 5) {
      output += "C";
      a--;
    }
  } else if (a === 4) {
    output += "CD";
  } else {
    while (a !== 0) {
      output += "C";
      a--;
    }
  }
  a = Math.floor((num % 100) / 10);
  if (a === 9) {
    output += "XC";
  } else if (a >= 5) {
    output += "L";
    while (a !== 5) {
      output += "X";
      a--;
    }
  } else if (a === 4) {
    output += "XL";
  } else {
    while (a !== 0) {
      output += "X";
      a--;
    }
  }
  a = Math.floor(num % 10);
  if (a === 9) {
    output += "IX";
  } else if (a >= 5) {
    output += "V";
    while (a !== 5) {
      output += "I";
      a--;
    }
  } else if (a === 4) {
    output += "IV";
  } else {
    while (a !== 0) {
      output += "I";
      a--;
    }
  }
  return output;
};

let input = 3749;

console.log(intToRoman(input));

// I	1
// V	5
// X	10
// L	50
// C	100
// D	500
// M	1000
