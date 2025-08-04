import React from 'react'
import './Contact.css'
import msg_icon from '../../assets/msg-icon.png'
import mail_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import location_icon from '../../assets/location-icon.png'
import white_arrow from '../../assets/white-arrow.png'
const Contact = () => {
    const [result, setResult] = React.useState("");

    const onSubmit = async (event) => {
      event.preventDefault();
      setResult("Sending....");
    //   event.target.reset();
      const formData = new FormData(event.target);
  
      formData.append("access_key", "8b7a6d4b-7e53-4820-8c2c-baac8d6f783f");
  
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
  
      const data = await response.json();
  
      if (data.success) {
        setResult("Form Submitted Successfully");
        event.target.reset();
      } else {
        console.log("Error", data);
        setResult(data.message);
      }
    };
    return (
        <div className='contact'>
            <div className="contact-col">
                <h3>Send us a message <img src={msg_icon} alt="" /></h3>
                <p>Feel free to reach out through contact form or find our contact information below. Your feedback, questions, and suggestions are important to us as we strive to provide exceptional service to our university community.</p>
                <ul>
                    <li> <img src={mail_icon} alt="" />cdeepakkumar377@gmail.com</li>
                    <li> <img src={phone_icon} alt="" />9123632906</li>
                    <li> <img src={location_icon} alt="" />kewataliya,darauli Bihar</li>
                </ul>
            </div>
            <div className="contact-col">
                <form onSubmit={onSubmit}>
                <label for="name">Your Name</label>
<input type="text" id="name" name="name" placeholder="Enter your name" required />

<label for="phone">Phone Number</label>
<input type="tel" id="phone" name="phone" placeholder="Enter your phone number" required />

<label for="message">Write Your Message Here</label>
<textarea id="message" name="message" rows="6" placeholder="Enter your message" required></textarea>


                    <button type='submit' className='btn dark-btn'>Submit now <img src={white_arrow} alt="" /></button>
                </form>
                <span>{result}</span>
            </div>
        </div>
    )
}

export default Contact
