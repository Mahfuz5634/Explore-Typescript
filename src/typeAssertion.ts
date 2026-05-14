const kgConverter = (
  input: string | number
): string | number | undefined => {
 
    if(typeof input =='number'){
        console.log("number value");
        return `total: ${input*100}`
        
    }
    else if(typeof input=="string"){
        let [val]=input.split("");
        return `convert value is: ${Number(val)*100}`
    }
};

const first=kgConverter(200) as number;
console.log(first);
