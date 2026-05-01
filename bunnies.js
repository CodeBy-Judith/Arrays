const bunnies = ["Lucy" , "Bella" , "Daisy" , "Lola" , "Milo", "Coco"
] ; 
// Add Mario to the end
bunnies.push ("Mario")  ;
// Remove Lucy
const index = bunnies.indexOf ("Lucy");
if (index !==  -1) {
    bunnies.splice (index, 1) ;
}
// Add Luigi to the beginning
bunnies.unshift ("Luigi") ;
console.log(bunnies);