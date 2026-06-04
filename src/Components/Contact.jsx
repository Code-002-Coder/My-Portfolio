import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";


const Contact = () => {
    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs
            .sendForm(
                "service_vo3uido",
                "template_9hiyyc2",
                form.current,
                "s-PChUq-x_M2ZQN_u"
            )
            .then(
                () => {
                    alert("Message Sent ✅");
                },
                (error) => {
                    console.log(error);
                    alert("Failed ❌");
                }
            );
    };

    return (
        <>
            <div className="main">

                <div className="whatsapp">
                    <h1>Connatct On WhatsApp</h1>
                    <p>Click the button below to contact me on WhatsApp!</p>
                    <button onClick={() => window.open(
                        "https://api.whatsapp.com/send/?phone=9979437661&text=Hey,+I+saw+your+portfolio+and+wanted+to+connect+with+you!&type=phone_number&app_absent=0",
                        "_blank"
                    )} className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm py-2.5 w-36 text-center leading-5">Contact Me</button>
                </div>
                <div className="con">

                    <div >
                        <h1 className="text-4xl font-bold mb-4 my-8 ">Contact Me</h1>
                    </div>
                    <div className="contact-form">
                        <form ref={form} onSubmit={sendEmail} className="space-y-4">
                            <div className="inputs">
                                <label htmlFor="name">Name: </label>
                                <input type="text" name="name" placeholder="Your Name" required />
                            </div>
                            <div className="inputs">
                                <label htmlFor="email">Email: </label>
                                <input type="email" name="email" placeholder="Your Email" required />
                            </div>
                            <div className="inputs">
                                <label htmlFor="message">Message: </label>
                                <textarea name="message" placeholder="Message" required />
                            </div>

                            <button type="submit" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm py-2.5 w-36 text-center leading-5">Send Message</button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Contact
