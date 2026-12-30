class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        let sorted_s = [...s].sort().join(""); 
        let array1 = sorted_s.split("");
        let sorted_t = [...t].sort().join("");
        let array2 =sorted_t.split("");
let flag = false;
        if( array1.length === array2.length){
            for(let i=0;i<array1.length;i++){
                if(array1[i]!==array2[i]){
                    flag = false;
                    return flag;
                }
            }
            flag = true;
            return flag;
        }
           return flag;
    }
}