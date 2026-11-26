const form = document.querySelector('form')
document.querySelector("#status").value='';
// console.log(statusbox)

form.addEventListener("submit", (e)=>{
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("mail").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const degree = document.getElementById("degree").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirmpassword").value.trim();
    let terms= document.getElementById("terms").checked;
    if(password!=confirmPassword){
        alert("invalid password")
        document.getElementById("password").value="";
        document.getElementById("confirmpassword").value="";
        document.getElementById("password").focus();
        // document.querySelector("#status").textContent="password not matched"
    }
    // if(!terms){
    //     alert("accept terms")
    //     // document.querySelector("#status").append="!Please accept terms and conditions"
    // }
    else{
        // now store data to mysql 
    }

    // console.log(name)
    // console.log(email)
    // console.log(contact)
    // console.log(degree)
})
