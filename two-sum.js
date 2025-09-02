const nums = [3, 3];
const target = 6;

const twoSum = function (nums, target) {
  for (let i = 0; i < nums.length - 1; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }
};

const twoSum2 = (nums, target) => {
  for (let i = 0; i < nums.length; i++) {
    let j = nums.indexOf(nums.find((num) => nums[i] + num === target));
    if (j > -1) {
      return [i, j];
    }
  }
};

console.log(twoSum(nums, target));
console.log(twoSum2(nums, target));
