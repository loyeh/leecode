var longestCommonPrefix = function (strs) {
  if (strs[0].length === 0) return "";
  if (strs.length === 1) return strs[0];
  for (let i = 0; i <= strs[0].length; i++) {
    let letter = strs[0][i];
    for (let j = 0; j < strs.length; j++) {
      if (letter !== strs[j][i] || i === strs[0].length) {
        if (i === 0) return "";

        return strs[0].slice(0, i);
      }
    }
  }
};

longestCommonPrefix(["flower", "flower", "flower", "flower"]);
