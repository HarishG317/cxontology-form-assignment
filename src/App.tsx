import { useState } from "react";
import "./App.css";

function App() {
  return (
    <main>
      <Header />
      <HeroBanner />
      <ContentGrid />
      <ContactForm />
      <Footer />
    </main>
  );
}

function Header() {
  return (
    <header className="header">
      <div className="logo">CXOntology</div>

      <nav>
        <a href="#capabilities">Capabilities</a>
        <a href="#about">About</a>
        <a href="#resources">Resources</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

function HeroBanner() {
  return (
    <section className="hero">
      <p className="eyebrow">CXOntology</p>
      <h1>Digital experience strategy, engineering, and optimization.</h1>
      <p>
        A sample homepage structure built with React and TypeScript for a
        CXOntology form submission use case.
      </p>
    </section>
  );
}

function ContentGrid() {
  return (
    <section className="grid-section" id="capabilities">
      <h2>Capabilities</h2>

      <div className="card-grid">
        <div className="card">
          <h3>Experience Strategy</h3>
          <p>Plan digital journeys and improve customer experience.</p>
        </div>

        <div className="card">
          <h3>Implementation</h3>
          <p>Support migrations, redesigns, and platform improvements.</p>
        </div>

        <div className="card">
          <h3>Managed Services</h3>
          <p>Provide ongoing support, optimization, and reporting.</p>
        </div>
      </div>
    </section>
  );
}

type ContactFormData = {
  firstName: string;
  lastName: string;
  businessEmail: string;
  companyName: string;
  jobTitle: string;
  message: string;
};

function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    firstName: "",
    lastName: "",
    businessEmail: "",
    companyName: "",
    jobTitle: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validateForm = () => {
    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.businessEmail ||
      !formData.companyName ||
      !formData.jobTitle
    ) {
      return "Please fill out all required fields.";
    }

    if (!isValidEmail(formData.businessEmail)) {
      return "Please enter a valid business email address.";
    }

    return "";
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSuccessMessage("");
    setErrorMessage("");

    const validationError = validateForm();

    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await fetch("/api/contact", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });

      const result = await response.json();

      if (!response.ok) {
        setErrorMessage(result.message || "Something went wrong. Please try again.");
        return;
      }

      setSuccessMessage(result.message);

      setFormData({
        firstName: "",
        lastName: "",
        businessEmail: "",
        companyName: "",
        jobTitle: "",
        message: "",
      });
    } catch {
      setErrorMessage("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-left">
        <p className="eyebrow">LET&apos;S TALK</p>

        <h2>
          Curious to see how we fit as a partner for your business? So are we.
        </h2>

        <p>
          From rebrands and redesigns to migrations, implementations, upgrades, and ongoing managed services — we're interested to know how we can add value. Email us or submit this form and a member of our team will reach out to you soon!
        </p>

        <a className="email-button" href="mailto:sales@cxontology.com">
          sales@cxontology.com →
        </a>
      </div>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        {successMessage && (
          <div className="success-message">{successMessage}</div>
        )}

        {errorMessage && <div className="error-message">{errorMessage}</div>}

        <div className="form-grid">
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="First name*"
          />

          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Last name*"
          />

          <input
            type="email"
            name="businessEmail"
            value={formData.businessEmail}
            onChange={handleChange}
            placeholder="Business email*"
          />

          <input
            type="text"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            placeholder="Company name*"
          />
        </div>

        <input
          type="text"
          name="jobTitle"
          value={formData.jobTitle}
          onChange={handleChange}
          placeholder="Job title*"
        />

        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="What's on your mind?"
        />

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Submit →"}
        </button>
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="logo">CXOntology</div>

      <div>
        <h4>Capabilities</h4>
        <p>Engineering</p>
        <p>Optimization</p>
      </div>

      <div>
        <h4>About</h4>
        <p>Leadership team</p>
        <p>Contact</p>
      </div>

      <div>
        <h4>Resources</h4>
        <p>Thought leadership</p>
        <p>Assessments</p>
      </div>
    </footer>
  );
}

export default App;