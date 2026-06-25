import "../styles/Contact.css";


function Contact(){


return(


<section id="contact" className="contact">


<div className="contact-left">


<p className="tag">
CONTACT MOTRIBE
</p>


<h1>
Let's Find Your Dream Car
</h1>


<p>

Visit our luxury showroom or contact our
automotive specialists today.

</p>



<div className="details">


<h3>
📍 Showroom
</h3>

<p>
MOTRIBE Luxury Motors,
Kerala, India
</p>



<h3>
📞 Phone
</h3>

<p>
+91 98765 43210
</p>



<h3>
✉ Email
</h3>

<p>
info@motribe.com
</p>


</div>


</div>





<div className="contact-form">


<h2>
Send Enquiry
</h2>



<input

type="text"

placeholder="Your Name"

/>



<input

type="email"

placeholder="Email Address"

/>



<input

type="tel"

placeholder="Phone Number"

/>



<select>


<option>
Select Service
</option>


<option>
Buy A Car
</option>


<option>
Sell My Car
</option>


<option>
Finance Support
</option>


</select>



<textarea

placeholder="Your Message"

/>



<button>
Submit Enquiry
</button>



</div>



</section>


)


}


export default Contact;