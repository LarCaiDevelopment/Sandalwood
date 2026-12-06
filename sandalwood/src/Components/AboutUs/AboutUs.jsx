import "./AboutUs.scss";
import { FaCheck } from "react-icons/fa";

const SERVICES = [
  "Kitchen installations",
  "Bespoke shelving & storage",
  "Doors, architraves & skirting",
  "Staircases",
  "Flooring",
  "Loft conversions & Velux windows",
  "Stud walls & plasterboarding",
  "Commercial second fix & shop fitting",
  "Decking & fencing",
  "Full property renovations",
];

const HIGHLIGHTS = [
  { value: "17+", label: "Years of experience" },
  { value: "Home & trade", label: "Residential and commercial" },
  { value: "Bespoke", label: "Made to fit your space" },
];

function AboutUs() {
  return (
    <section className="about">
      <div className="about__inner">
        <div className="about__content">
          <p className="about__eyebrow">About us</p>
          <h2 className="about__heading">Sandalwood Custom Carpentry</h2>
          <p className="about__text">
            At Sandalwood, we bring over 17 years of carpentry experience to homes and businesses across the South Coast.
            From a single door to a full renovation, we work with homeowners, landlords, builders and architects to make
            spaces that fit the way you live.
          </p>

          <ul className="about__highlights">
            {HIGHLIGHTS.map((h) => (
              <li key={h.label}>
                <strong>{h.value}</strong>
                <span>{h.label}</span>
              </li>
            ))}
          </ul>

        </div>

        <div className="about__card">
          <h3 className="about__subheading">What we do</h3>
          <ul className="about__services">
            {SERVICES.map((service) => (
              <li key={service}>
                <FaCheck aria-hidden="true" />
                {service}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;
