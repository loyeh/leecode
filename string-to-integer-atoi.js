var myAtoi = function (s) {
  let string = s.trimStart();
  let output = parseInt(string);
  if (!output) return 0;
  if (output < -2147483648) return -2147483648;
  if (output > 2147483647) return 2147483647;

  return output;
};

let input = "words and 987";

console.log(myAtoi(input));
