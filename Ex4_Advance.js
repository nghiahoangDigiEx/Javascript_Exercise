const s = "rat"
const t = "car"

var isAnagram = function(s, t) {
    if(s.length !== t.length) return false;
    let arr1 = new Array(26).fill(0);
    let arr2 = new Array(26).fill(0);
    console.log(arr1);
    console.log(arr2);
    for(let i=0;i<s.length;i++){
        arr1[s.charCodeAt(i)-97]++;
        arr2[t.charCodeAt(i)-97]++;
    }
    console.log(arr1);
    console.log(arr2);
    for(let i=0;i<26;i++){
        if(arr1[i]!=arr2[i]) return false;
    }
    return true;
};
console.log(isAnagram(s, t));