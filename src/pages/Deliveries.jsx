import "../styles/Deliveries.css";


function Deliveries(){


const photos=[

"/cars/clients1.jpeg",
"/cars/clients2.jpeg",
"/cars/clients3.jpeg",
"/cars/clients4.jpeg"

];


return(


<section id="deliveries" className="deliveries">


<p className="tag">
CUSTOMER DELIVERIES
</p>


<h1>
Keys To New Beginnings
</h1>


<p className="intro">

Every delivery is a celebration.
A moment where dreams meet reality.

</p>



<div className="delivery-grid">


{

photos.map((photo,index)=>(


<div className="delivery-card" key={index}>


<img src={photo}/>


</div>


))


}


</div>



</section>


)


}


export default Deliveries;