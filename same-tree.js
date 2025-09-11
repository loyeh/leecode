var isSameTree = function (p, q) {
  for (let i = 0; i < p.length; i++) {
    if (p[i] !== q[i]) return false;
  }
  return true;
};

let p1 = [1, 2];
let q1 = [1, null, 2];

console.log(isSameTree(p1, q1));
