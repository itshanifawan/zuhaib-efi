import AppointmentForm from "./AppointmentForm";
import { PhoneIcon } from "./Icons";

export default function AppointmentSection() {
  return (
    <section className="appointment-section" id="appointment">
      <div className="appointment-container">
        <div className="appointment-info">
          <span className="section-tag">BOOK YOUR VISIT</span>

          <h2>
            GET YOUR CAR
            <br />
            <span>BACK ON TRACK.</span>
          </h2>

          <p>
            Having trouble with your vehicle? Book an appointment
            with Zuhaib EFI Automobiles for professional EFI,
            hybrid and mechanical services.
          </p>

          <div className="appointment-contact">
            <span className="contact-icon" aria-hidden="true"><PhoneIcon size={24} /></span>
            <div>
              <small>CALL US FOR ASSISTANCE</small>
              <h3>+92 3169847727</h3>
            </div>
          </div>
        </div>

        <div className="appointment-card">
          <h3>BOOK AN APPOINTMENT</h3>
          <p>Fill out the form and our team will contact you.</p>
          <AppointmentForm />
        </div>
      </div>
    </section>
  );
}
