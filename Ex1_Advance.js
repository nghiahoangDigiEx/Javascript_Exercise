const nums = [2,7,11,15]
const target = 9

function twoSum(nums, target) {
    //map
    // const map = new Map();
    // for (let i = 0; i < nums.length; i++) {
    //     const complement = target - nums[i];
    //     if(map.has(complement)) {
    //         return [map.get(complement), i];
    //     }
    //     map.set(nums[i], i);
    // }

    //two pointer
    nums.sort((a, b) => a - b);
    let left = 0;
    let right = nums.length - 1;

    while (left < right) {
        const sum = nums[left] + nums[right];
        if (sum === target) {
            return [left, right];
        }
        else if(sum<target) {
            ++left;
        }
        else --right;
    }
}
console.log(twoSum(nums, target));
