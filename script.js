// foreach

// let a = [1,2,3,4,5,6]

// a.forEach((val)=>{
// console.log(val+' hello')

// })

//map

//  let a = [1,2,3,4,5,6]

//  let updatedArray =  a.map(function(val){

//   return val+2

//  })

//  console.log(updatedArray)

// let arr = [1, 2, 3, 4, 5, 6];

// let ans = arr.filter(function (value) {
//   if (value > 4) {
//     return true;
//   } else {
//     return false;
//   }
// });

// console.log(ans);


// let arr = [1, 2, 3, 4, 5, 6];


// let ans = arr.find(function(value){
//     if(value===1113)return true
//     else return false
// })

// console.log(ans)




// function abc(){ 
    
//     return "jis rste pr tum chal rhe ho na beta";
// }

 
// let ans =  abc() //55
//  console.log(ans)


// let ans = async ()=>{
//     let response = await fetch(`https://official-joke-api.appspot.com/random_joke`)
//     let finalAns = await response.json()
//      return finalAns
    
// } 
// ans().then(data =>{
//     console.log(data)
// })


async function abc(){
    const response = await fetch(`https://official-joke-api.appspot.com/random_joke`);
    const finalData =await response.json();
    console.log(finalData.setup)

}

abc();
console.log("hello")