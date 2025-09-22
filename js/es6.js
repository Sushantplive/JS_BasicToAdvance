let arr = [4,5,6]

for(let i in arr){
    console.log('i values---->', i) // this will return index (0,1,2)
}

for(let i of arr){
    console.log('i values---->', i) // this will return values (4,5,6)
}


