var romanToInt = function (s) {
  let sum = 0;
  const textArr = s
    .split("")
    .reverse()
    .map((i) => {
      switch (i) {
        case "I":
          return 1;
        case "V":
          return 5;
        case "X":
          return 10;
        case "L":
          return 50;
        case "C":
          return 100;
        case "D":
          return 500;
        case "M":
          return 1000;
      }
    });
  for (i = 0; i < textArr.length; i++) {
    if (i > 0 && textArr[i] < textArr[i - 1]) {
      sum -= textArr[i];
    } else {
      sum += textArr[i];
    }
  }
  return sum;
};

// I             1
// V             5
// X             10
// L             50
// C             100
// D             500
// M             1000

console.log(romanToInt("MCMXCIV"));
