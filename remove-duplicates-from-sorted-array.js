var removeDuplicates = function (nums) {
  k = 0;
  var output = [];
  let number = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== number) {
      k++;
      output.push(nums[i]);
      number = nums[i];
    }
  }
  return k;
};

console.log(removeDuplicates([1, 1, 2]));
