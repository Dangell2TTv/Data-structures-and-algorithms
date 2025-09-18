function isMonotonic(array) {
    // Write your code here.
    if(array.length === 0) return false;
    if(array.length <= 2) return false;
  
    let monotonicType = "non-decreasing";
  
    let i = 1;
    while(array[i] === array[i - 1] && i < array.length){
      i++;
    }
    if(i === array.length) return true;
    if(array[i] < array[i - 1]) monotonicType = "non-increasing";
  
    for(let i = 1; i < array.length; i++){
      if(monotonicType === "non-increasing"){
        if(array[i] > array[i - 1]) return false;
      }
      if(monotonicType === "non-decreasing"){
        if(array[i] < array[i - 1]) return false;
      }
    }
    
    return true;
  }
  

console.log(isMonotonic([-1, -5, -10, -1100, -1100, -1101, -1102, -9001]));  