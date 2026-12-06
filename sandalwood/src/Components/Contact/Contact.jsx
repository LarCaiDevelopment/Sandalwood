import "./Contact.scss";
import { IoIosSend, IoMdCall } from "react-icons/io";
import { MdOutlineMail, MdAccessTime, MdOutlineLocationOn } from "react-icons/md";

const PROJECT_TYPES = ["Kitchen", "Bathroom", "Fencing", "Storage & shelving", "Doors", "Garden building", "Other"];

function Contact() {
  return (
    <section className="contact">
      <div className="contact__card">
        <div className="contact__info">
          <p className="contact__eyebrow">Get a quote</p>
          <h2 className="contact__title">Let's talk about your project</h2>
          <p className="contact__intro">Tell us a bit about what you have in mind and we'll be in touch as soon as we can.</p>

          <ul className="contact__details">
            <li>
              <span className="contact__icon">
                <IoMdCall aria-hidden="true" />
              </span>
              <div>
                <span className="contact__label">Call</span>
                <a href="tel:+447825838552">+44 7825 838552</a>
              </div>
            </li>
            <li>
              <span className="contact__icon">
                <MdOutlineMail aria-hidden="true" />
              </span>
              <div>
                <span className="contact__label">Email</span>
                <a href="mailto:Sandalwoodcc@outlook.com">Sandalwoodcc@outlook.com</a>
              </div>
            </li>
            <li>
              <span className="contact__icon">
                <MdAccessTime aria-hidden="true" />
              </span>
              <div>
                <span className="contact__label">Hours</span>
                <span>Mon to Fri, 7am to 5pm</span>
              </div>
            </li>
            <li>
              <span className="contact__icon">
                <MdOutlineLocationOn aria-hidden="true" />
              </span>
              <div>
                <span className="contact__label">Based in</span>
                <span>Waterlooville, serving the South Coast</span>
              </div>
            </li>
          </ul>
        </div>

        <form action="https://formspree.io/f/xjkvoyay" method="POST" className="contact__form">
          <div className="contact__row">
            <div className="contact__field">
              <label htmlFor="first-name">First name</label>
              <input type="text" id="first-name" name="firstName" autoComplete="given-name" required />
            </div>
            <div className="contact__field">
              <label htmlFor="last-name">Last name</label>
              <input type="text" id="last-name" name="lastName" autoComplete="family-name" required />
            </div>
          </div>

          <div className="contact__row">
            <div className="contact__field">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" autoComplete="email" required />
            </div>
            <div className="contact__field">
              <label htmlFor="phone">
                Phone <span className="contact__optional">(optional)</span>
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                autoComplete="tel"
                onInput={(e) => {
                  e.target.value = e.target.value.replace(/[^0-9+()\s]/g, "");
                }}
              />
            </div>
          </div>

          <fieldset className="contact__field contact__types">
            <legend>Type of project</legend>
            <div className="contact__chips">
              {PROJECT_TYPES.map((type) => (
                <label key={type} className="contact__chip">
                  <input type="radio" name="projectType" value={type} />
                  <span>{type}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="contact__field">
            <label htmlFor="message">Tell us about your project</label>
            <textarea id="message" name="message" rows="5" placeholder="What would you like made or fitted, and roughly when?" required></textarea>
          </div>

          <button type="submit" className="contact__submit">
            Send message <IoIosSend aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
