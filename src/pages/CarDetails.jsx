import {useParams} from "react-router-dom";

import cars from "../data/cars";

import "../styles/CarDetails.css";


function CarDetails(){


const {id}=useParams();


const car = cars.find(

(item)=>item.id === Number(id)

);



return(


<div className="details">


<div className="details-image">


<img src={car.image}/>


</div>



<div className="details-info">


<h1>
{car.name}
</h1>


<h2>
{car.displayPrice}
</h2>



<p>
Brand : {car.brand}
</p>


<p>
Year : {car.year}
</p>


<p>
Mileage : {car.km}
</p>



<h3>
Luxury Features
</h3>


<ul>

<li>Premium Leather Interior</li>

<li>Advanced Driver Assistance</li>

<li>Digital Cockpit</li>

<li>Performance Engine</li>

<li>Certified Inspection</li>

</ul>



<button>

Book Test Drive

</button>



</div>


</div>


)


}


export default CarDetails;