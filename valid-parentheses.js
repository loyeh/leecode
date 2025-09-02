var isValid = function (s) {
  if (s == "" || s == null || s.length == 0) {
    return true;
  }
  if (s.length % 2 !== 0) {
    return false;
  }
  let arr = [];
  for (let i = 0; i <= s.length; i++) {
    if (s[i] === "(" || s[i] === "[" || s[i] === "{") arr.push(s[i]);
    if (s[i] === ")" || s[i] === "]" || s[i] === "}") {
      if (s[i] === ")" && arr[arr.length - 1] !== "(") {
        return false;
      }
      if (s[i] === "]" && arr[arr.length - 1] !== "[") {
        return false;
      }
      if (s[i] === "}" && arr[arr.length - 1] !== "{") {
        return false;
      }
      arr.pop();
    }
  }
  if (arr.length > 0) return false;
  return true;
};
console.log(isValid("()(]"));
