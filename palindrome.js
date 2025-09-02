const isPalindrome = function (x) {
  let reminder = 0;
  let arr = [];
  if (x < 0) {
    return false;
  }
  if (x < 10) {
    return true;
  } else {
    while (x != 0) {
      reminder = x % 10;
      x = Math.trunc(x / 10);
      arr.push(reminder);
    }
  }
  for (i = 0; i < arr.length / 2; i++) {
    if (arr[i] != arr[arr.length - 1 - i]) {
      return false;
    }
  }
  return true;
};

console.log(isPalindrome(1200021));
