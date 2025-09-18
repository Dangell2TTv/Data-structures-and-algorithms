function generateDocument(characters, document) {
    // Write your code here.
    let result = true;
    const mapChar = new Map();
    const mapDoc =  new Map();
  
    for(const char of characters){
      if(mapChar.has(char))
      {
        mapChar.set(char, mapChar.get(char) + 1);
      }else{
        mapChar.set(char, 1);
      }
    }
  
    for(const doc of document){
      if(mapDoc.has(doc))
      {
        mapDoc.set(doc, mapDoc.get(doc) + 1);
      }else{
        mapDoc.set(doc, 1);
      }
    }
  
    for(const [key, val] of mapDoc.entries()){
      if(!mapChar.has(val))
      {
        result = false;
        break;
      }
      if(mapChar.get(val) < val){
        result = false;
        break;
      }
    }
    return result;
  }
  
console.log(generateDocument("    ", "    "));
  