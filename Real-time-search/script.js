let users = [
  {
    name: "Kiara Mehta",
    pic: "https://images.unsplash.com/photo-1755977546165-1d4e955ff63e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyfHx8ZW58MHx8fHx8",
    bio: "main character energy | coffee > everything",
  },
  {
    name: "Kirti Singh",
    pic: "https://images.unsplash.com/photo-1607746882042-944635dfe10e",
    bio: "Tech enthusiast | Gamer | Dreaming big",
  },
  {
    name: "Sanya Kapoor",
    pic: "https://i.pinimg.com/736x/0d/60/40/0d6040a7ec6513201a40811b33664bb6.jpg",
    bio: "Lost in books | Sunset lover 🌅",
  },
  {
    name: "Rohan Malhotra",
    pic: "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
    bio: "Fitness junkie 💪 | Music is therapy",
  },
  {
    name: "Ananya Sharma",
    pic: "https://i.pinimg.com/736x/45/db/9c/45db9c956a993fd0c9cc1a0a2d278418.jpg",
    bio: "Smiles, coffee & little adventures ✨",
  },
  {
    name: "Devansh Verma",
    pic: "https://i.pinimg.com/736x/45/29/24/452924175632c9bb3d6d7cea8c4f3746.jpg",
    bio: "Building dreams with code 💻",
  },
  {
    name: "Meera Joshi",
    pic: "https://i.pinimg.com/736x/5d/a1/12/5da11244d88d36987875e79652b0080f.jpg",
    bio: "Art, travel, and everything in between 🎨✈️",
  },
];

function showUser(arr) {
  arr.forEach(function (user) {
  

    // Create card
    const card = document.createElement("div");
    card.classList.add("card");

    // Image
    const img = document.createElement("img");
    img.src = user.pic;
    img.classList.add("bg-img");

    // Blur div
    const blured = document.createElement("div");
    // blured.style.backgroundImage = `url(${user.pic})`
    blured.classList.add("blured");

    // Content div
    const content = document.createElement("div");
    content.classList.add("content");

    // h3
    const h3 = document.createElement("h3");
    h3.textContent = user.name;

    // p
    const p = document.createElement("p");
    p.textContent = user.bio;

    // Append hierarchy
    content.appendChild(h3);
    content.appendChild(p);

    card.appendChild(img);
    card.appendChild(blured);
    card.appendChild(content);

    document.querySelector(".cards").appendChild(card);
  });
}

showUser(users);

let inp = document.querySelector(".inp")
inp.addEventListener("input",function(){
    let search =inp.value.trim().toLowerCase()
    

    let newusers = users.filter((user) =>{
        return   user.name.toLowerCase().startsWith(search);
    })

    document.querySelector(".cards").innerHTML ="";
    showUser(newusers)

})

// saara users show karaana
// filter karna har baar input karne pe
// show karna filterd users
