const nums = [1,2,3,1]
var containsDuplicate = function(nums) {
    //set
    // const set = new Set();
    // for(let i=0;i<nums.length;i++){
    //     set.add(nums[i]);
    // }
    // if(set.size === nums.length) return false;
    // return true;

    //map
    const map = new Map();
    for(let i=0;i<nums.length;i++){
        if(map.has(nums[i])) return true;
        map.set(nums[i], i);
    }
    return false;

    
};
console.log(containsDuplicate(nums));