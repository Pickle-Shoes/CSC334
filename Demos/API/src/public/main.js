//client side js, runs on user end devices
const greeting = document.getElementById("greeting")


async function getUser(id){
    const res = await fetch(`/api/users/${id}`)

    if(!res.ok){
        throw res
    }

    const data = await res.json()
    return data

}

getUser(1).then((data) => {
    greeting.innerText = `Hi, ${data.email}`
}).catch((err) => {
    console.log(err)
})




// fetch("/api/users/1")
//     .then((res) =>{
//         if(!res.ok){
//             throw res
//         }
//         return res.json()
//     })
//     .then((data) => { // .then for the returned promise of res.json(). The response is fully loaded
//         console.log(data)
        
//     })
//     .catch((err) => {
//         console.log(err)
//     })


document.forms[0].onsubmit = function (event) {
    event.preventDefault()

    //this allows us to access each input part of the form without using getElementByID
    let valid = true
    if(!this.email.value || this.email.value.length == 0){
        valid = false;
        const error = document.createElement("span")
        error.innerText = "Email is required"
        this.email.after(error) //after makes new element after the selected element in this case it makes error
    }

    if(valid){
        const body = JSON.stringify({
            email: this.email,
            username: this.username.value
        })

        fetch("/api/users", {
            method: "POST",
            body,
            headers:{
                "content-type": "application/json" //telling express this is json so it knows
            }
        }).then((res) => {
            if(!res.ok){
                throw res
            }

            return res.json()
        }).then((data) =>{
            console.log(data)
            // windown.location.hre = "/home" //how to redirect user to another page after form submission

        }).catch((err) =>{
            console.log(err)
        })
    }
}