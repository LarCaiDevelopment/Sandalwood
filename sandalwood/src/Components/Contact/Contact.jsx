import "./Contact.scss";
import { IoIosSend } from "react-icons/io";
import { IoMdCall } from "react-icons/io";
import { MdOutlineMail } from "react-icons/md";
import { CgProfile } from "react-icons/cg";
import { GoPencil } from "react-icons/go";
import { MdAccessTime } from "react-icons/md";

function Contact() {
  return (
    <div className="contact">
      <div className="contact__image_wrapper">
        <div className="contact__wrapper">
          <h2 className="contact__right_title">
            Contact Us
            <span className="line__style" role="presentation" aria-hidden="true"></span>
          </h2>
          <p className="contact__right_text">Tell us a bit about your desired project and we'll be in touch as soon as we can.</p>
          <ul className="contact__details">
            <li>
              <IoMdCall aria-hidden="true" />
              <a href="tel:+447825838552">+44 7825 838552</a>
            </li>
            <li>
              <MdOutlineMail aria-hidden="true" />
              <a href="mailto:Sandalwoodcc@outlook.com">Sandalwoodcc@outlook.com</a>
            </li>
            <li>
              <MdAccessTime aria-hidden="true" />
              <span>Mon to Fri, 7am to 5pm</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="contact__form_wrapper">
        <div className="contact__form">
          <form action="https://formspree.io/f/xjkvoyay" method="POST" className="contact__form_fields">
            <div className="contact__form_row">
              <div className="contact__form_group">
                <label htmlFor="first-name">
                  <CgProfile /> Name<span className="contact__required"></span>
                </label>
                <input type="text" id="first-name" name="firstName" required />
              </div>
              <div className="contact__form_group">
                <label htmlFor="last-name">
                  <CgProfile /> Last Name<span className="contact__required"></span>
                </label>
                <input type="text" id="last-name" name="lastName" required />
              </div>
            </div>
            <div className="contact__form_row">
              <div className="contact__form_group">
                <label htmlFor="email">
                  <MdOutlineMail /> Email<span className="contact__required"></span>
                </label>
                <input type="email" id="email" name="email" required />
              </div>
              <div className="contact__form_group">
                <label htmlFor="phone">
                  <IoMdCall /> Phone (optional)
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  onInput={(e) => {
                    e.target.value = e.target.value.replace(/[^0-9+()\s]/g, "");
                  }}
                  autoComplete="tel"
                />
              </div>
            </div>
            <div className="contact__form_group_message">
              <label htmlFor="message">
                <GoPencil /> Message<span className="contact__required"></span>
              </label>
              <textarea id="message" name="message" rows="4" required></textarea>
            </div>
            <button type="submit" className="contact__submit_button">
              SUBMIT{" "}
              <span className="contact__submit_icon">
                <IoIosSend />
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
