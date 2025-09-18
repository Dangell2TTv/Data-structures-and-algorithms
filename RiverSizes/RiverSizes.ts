
function addRiver(matrix: number[][], size: number, xCoord: number, yCoord: number) {
  if (yCoord >= matrix.length || xCoord >= matrix[0].length || yCoord < 0 || xCoord < 0) return size;
  if (matrix[yCoord][xCoord] === 0) return size;

  matrix[yCoord][xCoord] = 0;
  
  // Up
  size = addRiver(matrix, size, xCoord, yCoord - 1);
  // Right
  size = addRiver(matrix, size, xCoord + 1, yCoord);
  // Down
  size = addRiver(matrix, size, xCoord, yCoord + 1);
  // Left
  size = addRiver(matrix, size, xCoord - 1, yCoord);
  return size + 1;
}

export function riverSizes(matrix: number[][]) {
  // Write your code here.
  const result: number[] = [];
  for (let y = 0; y < matrix.length; y++){

    for (let x = 0; x < matrix[0].length; x++){

      if (matrix[y][x] === 1){
        result.push(addRiver(matrix, 0, x, y));
      }
    }
  }
    
  return result;
}



const matrix = [
    [1, 0, 0, 0, 0, 0, 1],
    [0, 1, 0, 0, 0, 1, 0],
    [0, 0, 1, 0, 1, 0, 0],
    [0, 0, 1, 1, 1, 0, 0],
    [0, 0, 1, 0, 1, 0, 0],
    [0, 1, 0, 0, 0, 1, 0],
    [1, 0, 0, 0, 0, 0, 1]
]

console.log(riverSizes(matrix));