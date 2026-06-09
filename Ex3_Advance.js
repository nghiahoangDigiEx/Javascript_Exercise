const nums = [2,2,1,1,1,2,2]
var majorityElement = function(nums) {
    var rate = nums.length/2;
    const map = new Map();
    for(let i=0;i<nums.length;i++){
        var x;
        if(map.has(nums[i])){
            x = map.get(nums[i]);
        }
        else x = 0;

        if(x+1>rate) return nums[i];
        map.set(nums[i],x+1);
    }
};
console.log(majorityElement(nums));