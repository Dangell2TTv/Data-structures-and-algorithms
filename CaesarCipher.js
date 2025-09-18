function caesarCipherEncryptor(string, key) {
    // Write your code here.
    const alphabet = "abcdefghijklmnopqrstuvwxyz".split("");
    for(let i = 0; i < string.length; i++){
      let letterIndex = alphabet.findIndex(el => el === string[i]);
      if(letterIndex === -1) return null;
      let count = key;
      while(count > 0){
        letterIndex++;
        count--;
        console.log(string[i], letterIndex);
        if(letterIndex === 26){ // If total of letters in alphabet
          letterIndex = 0;
        }
      }
      console.log("resultIndex", alphabet[letterIndex]);
      string[i] = alphabet[letterIndex];
    }
    
    return string;
  }

  
  console.log(caesarCipherEncryptor("xyz", 2));