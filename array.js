

let names = ["shruti", "diksha", "payal", "dipali","priyanshi"];
let find = names.indexOf("payal", 3);
console.log(find);



let name = ["shruti", "diksha", "payal", "dipali","priyanshi","payal","diksha"];
let findName = name.indexOf("payal", 3);
console.log(findName);


// reverse() method

let arr8 = [1,2,3,4,5];
let reverse = arr8.reverse();
console.log(arr8);  
console.log(reverse);




let number = [1,2,3,4,5];
number.reverse();
console.log(number);  

let num = [10,20,30,40,50,];
num.reverse();
console.log(num);

// high Orser Array Mahods in javaScript

// forEach Mathod

let arr= [10,20,30,40,50,60];
arr.forEach(function(value,index, array){
    console.log(value,index,array);

}
) ;


let arrs= [10,20,30,40,50,60];
arrs.forEach(function(value,index){
    console.log(`value ${value} ka index ${index}`);

}
) ;


