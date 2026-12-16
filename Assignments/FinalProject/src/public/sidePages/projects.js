const createProjectForm = document.getElementById("createProjectForm")
const retrieveProjectForm = document.getElementById("retrieveProjectForm")
const projectContainer = document.getElementById("projects-list")

async function getProject(id){
    const res = await fetch(`/api/projects/${id}`)

    if(!res.ok){
        throw res
    }

    const data = await res.json()
    return data

}

async function renderProject(data){
     const projectCard = document.createElement("div");
            projectCard.innerHTML = `
                <h3>${data.project_title}</h3>
                <p>${data.project_description}</p>
            `;
        projectCard.classList.add("projectCard");
        projectContainer.append(projectCard);
        
}

createProjectForm.onsubmit = function (event) { // update for project database
    event.preventDefault()

    //this allows us to access each input part of the form without using getElementByID
    let valid = true
    if(!this.project_title.value || this.project_title.value.length == 0){
        valid = false;
        const error = document.createElement("span")
        error.innerText = "Title is required"
        this.project_title.after(error) //after makes new element after the selected element in this case it makes error
    }

    if(valid){
        const body = JSON.stringify({
            project_title: this.project_title.value,
            project_description: this.project_description.value
        })

        fetch("/api/projects", {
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
            //console.log(data)
            renderProject(data);            
            this.reset();
            // windown.location.hre = "/home" //how to redirect user to another page after form submission

        }).catch((err) =>{
            console.log(err)
        })
    }
}

retrieveProjectForm.onsubmit = async function (event) {
    event.preventDefault();
    const id = this.retrieve.value.trim();
    if (!id){
        return;
    }   

    try {
        const data = await getProject(id);
        projectContainer.innerHTML = ""; // Clears previous display so it shows just the requested one
        renderProject(data);
    } catch (err) {
        console.error("Could not find project:", err);
    }
};