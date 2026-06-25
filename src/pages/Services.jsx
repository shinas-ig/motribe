import "../styles/Services.css";


function Services(){


const services=[


{
title:"Vehicle Inspection",
image:"/cars/inspection.webp",
desc:"Complete multi-point inspection to ensure every vehicle meets MOTRIBE standards."
},


{
title:"Luxury Car Certification",
image:"/cars/certi1.webp",
desc:"Verified premium vehicles with complete history and quality assurance."
},


{
title:"Finance Assistance",
image:"/cars/fin.webp",
desc:"Flexible financing solutions designed for luxury car ownership."
},


{
title:"Insurance Support",
image:"/cars/insurance.webp",
desc:"Hassle-free insurance solutions with expert assistance."
},


{
title:"Exchange Services",
image:"/cars/exchange.webp",
desc:"Upgrade your vehicle with our seamless exchange program."
},


{
title:"After Sales Support",
image:"/cars/after1.webp",
desc:"Premium maintenance and customer support after purchase."
}


];



return(


<section id="services" className="services">


<p className="tag">
OUR SERVICES
</p>


<h1>
Beyond Buying A Car
</h1>



<div className="service-grid">


{

services.map((service,index)=>(


<div className="service-card" key={index}>


<img 
src={service.image}
/>


<div className="service-content">


<h2>
{service.title}
</h2>


<p>
{service.desc}
</p>


</div>


</div>


))


}


</div>


</section>


)


}



export default Services;