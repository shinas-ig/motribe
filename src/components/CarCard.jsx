import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import "../styles/Cars.css";


function CarCard({car}){


return(


<motion.div

className="car-card"

whileHover={{
scale:1.05
}}

transition={{
duration:0.3
}}

>


<img src={car.image}/>


<div className="car-info">


<h2>
{car.name}
</h2>


<p>
Year : {car.year}
</p>


<p>
driven : {car.km}
</p>


<h3>
{car.displayPrice}
</h3>


<Link to={`/car/${car.id}`}>

<button>
View Details
</button>

</Link>


</div>


</motion.div>


)


}


export default CarCard;