let url="https://universities.hipolabs.com/search?name=";
let btn=document.querySelector("button");
btn.addEventListener("click",async()=>{
    let country=document.querySelector("input").value;
    console.log(country);
    let collages=await getCollage(country);
    console.log(collages);
    show(collages);
})

function show(collages){
    let list=document.querySelector("ul");
    list.innerText="";
    if(collages.length === 0){
        list.innerHTML = "No universities found";
    }
    for(col of collages){
        console.log(col.name);
        let li=document.createElement("li");
        li.innerText=col.name;
        list.appendChild(li);
    }
}

async function getCollage(country){
    try{
        let res=await axios.get(url+country);
        return res.data
    }
    catch(e){
        console.log(e);
        return [];
    }
}

