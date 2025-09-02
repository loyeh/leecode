var plusOne = function (digits) {
  let arr = [];
  for (let i = digits.length - 1; i >= 0; i--) {
    digits[i] = digits[i] + 1;
    if (digits[i] === 10) {
      arr.push(0);
      digits.pop();
      if (digits.length === 0) digits.push(1);
    } else break;
  }
  return digits.concat(arr);
};

console.log(plusOne([9, 9, 9, 9]));
