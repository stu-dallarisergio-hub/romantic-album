import "./App.css";
import { useState, useEffect, useRef } from "react";

import musicFile from "./assets/music/love.mp3";

import p1 from "./assets/photos/photo1.jpg";
import p2 from "./assets/photos/photo2.jpg";
import p3 from "./assets/photos/photo3.jpg";
import p4 from "./assets/photos/photo4.jpg";

function App(){

const photos=[p1,p2,p3,p4]

const [page,setPage]=useState(0)
const [playing,setPlaying]=useState(false)

const audioRef = useRef(null)

const next=()=>{
if(page < photos.length-1){
setPage(page+1)
createExplosion()
}
}

const prev=()=>{
if(page > 0){
setPage(page-1)
createExplosion()
}
}

const toggleMusic=()=>{
if(!playing){
audioRef.current.play()
}else{
audioRef.current.pause()
}
setPlaying(!playing)
}

useEffect(()=>{

const container=document.querySelector(".floating")

for(let i=0;i<30;i++){

const heart=document.createElement("div")
heart.className="floating-heart"

heart.style.left=Math.random()*100+"%"
heart.style.animationDuration=5+Math.random()*10+"s"
heart.style.opacity=Math.random()

container.appendChild(heart)

}

},[])

function createExplosion(){

const explosion=document.createElement("div")
explosion.className="explosion"

for(let i=0;i<20;i++){

const piece=document.createElement("div")
piece.className="heart-piece"

piece.style.left="50%"
piece.style.top="50%"

const angle=Math.random()*360
const distance=100+Math.random()*100

piece.style.setProperty("--x",Math.cos(angle)*distance+"px")
piece.style.setProperty("--y",Math.sin(angle)*distance+"px")

explosion.appendChild(piece)

}

document.body.appendChild(explosion)

setTimeout(()=>{
explosion.remove()
},1000)

}

return(

<div className="container">

<audio ref={audioRef} loop>
<source src={musicFile} type="audio/mp3"/>
</audio>

<div className="floating"></div>

<h1 className="title">Our Memories 💕</h1>

<div className="book">

<div key={page} className="page flip">

<img src={photos[page]} className="photo"/>

</div>

</div>

<div className="controls">

<button onClick={prev}>⬅</button>
<button onClick={next}>➡</button>

</div>

<button className="musicBtn" onClick={toggleMusic}>
{playing ? "Pause music 💔" : "Play our song 💖"}
</button>

<div className="message">

<p>
You are the most important person in my life.
I wouldn't change you for anything in the world.
</p>

<p>
I am the happiest and luckiest man alive
because I have you.
</p>

<p>
Without you my life would be empty.
Every smile you give me makes my world brighter.
</p>

<p>
Your smile completes me.
And I want to see billions more of them.
</p>

</div>

</div>

)

}

export default App