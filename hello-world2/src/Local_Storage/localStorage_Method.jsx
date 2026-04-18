function Storage()
 { const obj=[{
     name:"Megaruf Bilal",
    age:20,
    dob:"30-11-2005",
    city:"Trichy"
},{name:"Mithun",age:19,dob:"13-11-2005",city:"Trichy"}]
localStorage.setItem("User",JSON.stringify(obj));
localStorage.removeItem("User");
const data=JSON.parse(localStorage.getItem("User") || '"Empty Object"');
console.log(data);
}
export default Storage;