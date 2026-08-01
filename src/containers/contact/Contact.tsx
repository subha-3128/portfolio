import React, {useContext} from "react";
import "./Contact.scss";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import {illustration, contactInfo} from "../../portfolio";
import { motion } from "framer-motion";
import email from "../../assets/lottie/email";
import DisplayLottie from "../../components/displayLottie/DisplayLottie";
import contactMailDark from "../../assets/images/contactMailDark.svg";
import StyleContext from "../../contexts/StyleContext";

export default function Contact() {
  const {isDark} = useContext(StyleContext);
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }}>
      <div className="main contact-margin-top" id="contact">
        <div className="contact-div-main">
          <div className="contact-header">
            <h1 className="heading contact-title">{contactInfo.title}</h1>
            <p
              className={
                isDark
                  ? "dark-mode contact-subtitle"
                  : "subTitle contact-subtitle"
              }
            >
              {contactInfo.subtitle}
            </p>
            <div
              className={
                isDark ? "dark-mode contact-text-div" : "contact-text-div"
              }
            >
              {contactInfo.number && (
                <>
                  <a
                    className="contact-detail"
                    href={"tel:" + contactInfo.number}
                  >
                    {contactInfo.number}
                  </a>
                  <br />
                  <br />
                </>
              )}
              <div className="contact-form-container">
                <form className="contact-form" action="https://formspree.io/f/your_form_id" method="POST">
                  <input type="text" name="name" placeholder="Your Name" required className={isDark ? "dark-mode" : ""} />
                  <input type="email" name="email" placeholder="Your Email" required className={isDark ? "dark-mode" : ""} />
                  <textarea name="message" placeholder="Your Message" required rows={5} className={isDark ? "dark-mode" : ""}></textarea>
                  <button type="submit" className="main-button">Send Message</button>
                </form>
              </div>
              <SocialMedia />
            </div>
          </div>
          <div className="contact-image-div">
            {illustration.animated ? (
              <DisplayLottie animationData={email} />
            ) : (
              <img
                alt="Man working"
                src={contactMailDark}
              ></img>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
