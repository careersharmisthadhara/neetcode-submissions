class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        let sortedNums = nums.map((val, idx) => ({ val, idx })).sort((a, b) => a.val - b.val);
        let start = 0;
        let end = sortedNums.length -1;
        let output=[]
        while (start<end){
            let sum = sortedNums[start].val + sortedNums[end].val;
            if(sum===target){
              
                output.push(sortedNums[start].idx, sortedNums[end].idx);
                return output.sort((a, b) => a - b);
            }

            if(sum>target){
                end--;
            }

            else{
                start ++;
               
            }
          
        }
        return output;
    }
}