import "../styles/Home.css";

import CarCard from "../components/CarCard";
import cars from "../data/cars";

import Services from "./Services";
import Deliveries from "./Deliveries";
import About from "./About";
import Contact from "./Contact";

import { motion } from "framer-motion";

import "../styles/Cars.css";



function Home(){


return(

<>


<section id="home" className="hero">


<motion.div

className="overlay"

initial={{opacity:0,y:50}}

animate={{opacity:1,y:0}}

transition={{duration:1}}

>


<p className="small">
WELCOME TO MOTRIBE
</p>


<h1>
Drive Beyond
<br/>
Ordinary
</h1>


<p className="desc">

Premium pre-owned luxury vehicles
crafted for those who demand excellence.

</p>


<button>
Explore Collection
</button>


</motion.div>


</section>





<section id="cars" className="featured">


<h1>
Featured Collection
</h1>



<div className="car-grid">


{

cars.map((car)=>(

<CarCard

key={car.id}

car={car}

/>

))


}


</div>


</section>





<Services/>
<Deliveries/>


<About/>


<Contact/>




</>


)

}



export default Home;