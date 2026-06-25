import "../styles/Navbar.css";


function Navbar(){


return(


<nav>


<div className="brand">
<div className="logo">


 <img src="/cars/logo.png" alt="MOTRIBE Logo"/>
 </div>
<h2>
MOTRIBE
</h2>

<span>
Luxury Motors
</span>

</div>



<div className="nav-links">


<a href="#home">
Home
</a>


<a href="#cars">
Cars
</a>


<a href="#services">
Services
</a>


<a href="#about">
About
</a>


<a href="#contact">
Contact
</a>


</div>



</nav>


)

}


export default Navbar;