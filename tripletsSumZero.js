function isTripletInArray(array, triplet) {
    let result = false;
    if (array.length === 0) return result;

    for (let i = 0; i < array.length; i++) {
        if (array[i][0] === triplet[0] && array[i][1] === triplet[1] && array[i][2] === triplet[2]) {
            result = true;
            break;
        }
    }

    return result;
}


/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function (nums) {
    let i = 0;
    let j = i + 1;
    let k = nums.length - 1;
    let visited = [];
    let result = [];

    nums.sort((a, b) => a - b);
    for (i = 0; i < nums.length - 2; i++) {
        j = i + 1;
        k = nums.length - 1;
        while (j < k) {
            const triplet = [nums[i], nums[j], nums[k]];
            if (isTripletInArray(visited, triplet)) {
                if(nums[j - 1] === nums[j])
                {
                    j++;
                }
                if(nums[k + 1] === nums[k])
                {
                    k--;
                }
                continue;
            }
            else {
                visited.push(triplet);
            }
            const currentSum = nums[i] + nums[j] + nums[k];
            if (currentSum === 0) {
                result.push(triplet);
                j++;
                k--;
                continue;
            }
            else if (currentSum < 0) {
                j++;
            }
            else if (currentSum > 0) {
                k--;
            }
        }
    }
    return result;
};

console.log(threeSum([-4,-2,-2,-2,0,1,2,2,2,3,3,4,4,6,6])); // [[-4,-2,6],[-4,0,4],[-2,-2,4],[-2,0,2],[0,1,1],[0,2,-2],[1,-1,0],[2,-2,0]]