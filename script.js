function frankenSplice(arr1, arr2, index) {
    
    let newArray1 = arr1.slice();
    let newArray2 = arr2.slice();
    
    for(let i = newArray1.length-1; i >= 0 ; i--) {
        newArray2.splice(index, 0, newArray1[i]);
    }
    console.log(arr1);
    console.log(arr2);
    return newArray2;
}

console.log(frankenSplice([1, 2, 3], [4, 5], 1));
console.log(frankenSplice([1, 2], ["a", "b"], 1));
console.log(frankenSplice(["claw", "tentacle"], ["head", "shoulders", "knees", "toes"], 2));
console.log(frankenSplice([1, 2, 3, 4], [], 0));
