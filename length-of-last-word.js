var lengthOfLastWord = function (s) {
  s = s.trim();
  let array = s.split(" ");
  return array[array.length - 1].length;
};

console.log(lengthOfLastWord(" hks kbfk jhbfhbqeh   "));
