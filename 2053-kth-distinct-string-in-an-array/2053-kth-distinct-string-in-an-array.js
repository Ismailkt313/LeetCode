/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
var kthDistinct = function(arr, k) {
    let obj = {}
    for(let val of arr){
        obj[val] = (obj[val]||0) + 1
    }
    console.log(obj)
    let ab = 0
    for(let key in obj){
        if(obj[key] == 1){
            ab++
        }
        if(ab == k){
            return key 
        }
    }
    return ""
};