import {useState} from "react";

import cars from "../data/cars";

import CarCard from "../components/CarCard";

import "../styles/Inventory.css";


function Inventory(){


const [search,setSearch] = useState("");

const [brand,setBrand] = useState("All");



const filteredCars = cars.filter((car)=>{


return(

car.name
.toLowerCase()
.includes(search.toLowerCase())

&&

(brand==="All" || car.brand===brand)

)


});



return(


<div className="inventory">


<h1>
MOTRIBE Collection
</h1>


<div className="filters">


<input

placeholder="Search luxury cars..."

value={search}

onChange={(e)=>setSearch(e.target.value)}

/>



<select

onChange={(e)=>setBrand(e.target.value)}

>


<option>
All
</option>


<option>
Mercedes
</option>


<option>
BMW
</option>


<option>
Porsche
</option>


<option>
Audi
</option>


</select>



</div>



<div className="inventory-grid">


{

filteredCars.map((car)=>(


<CarCard

key={car.id}

car={car}


/>


))


}


</div>



</div>


)


}



export default Inventory;