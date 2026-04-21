import { useState } from "react";
import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import heroCampus from "../assets/hero-campus1.jpeg";

import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    grade: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", phone: "", email: "", grade: "", message: "" });
    }, 2000);
  };

  return (
    <Layout>
      <PageHero
        eyebrow="Contact"
        title="We'd love to hear from you."
        subtitle="Get in touch with our admissions team or schedule a campus visit."
        image={heroCampus}
      />

      {/* CONTACT INFO & FORM */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12">
            
            {/* CONTACT INFORMATION */}
            <div>
              <div className="text-gold uppercase tracking-[0.25em] text-xs font-semibold mb-3">
                Get in Touch
              </div>

              <h2 className="font-display text-4xl font-bold text-primary leading-tight mb-6">
                Visit our campus, meet our family.
              </h2>

              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                We welcome parents and prospective students for guided campus tours from Monday to Saturday.
                Our admissions team is ready to answer all your questions.
              </p>

              <div className="space-y-6">
                {/* ADDRESS */}
                <div className="flex gap-4 items-start">
                  <div className="h-10 w-10 rounded-lg bg-gradient-hero text-primary-foreground grid place-items-center flex-shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-primary mb-1">Address</div>
                    <div className="text-muted-foreground">
                      Door No 2B, Near Athidhi International Hotel,<br />
                      Gubbala Vari Street, RR Peta,<br />
                      Eluru, Andhra Pradesh 534002
                    </div>
                  </div>
                </div>

                {/* PHONE */}
                <div className="flex gap-4 items-start">
                  <div className="h-10 w-10 rounded-lg bg-gradient-hero text-primary-foreground grid place-items-center flex-shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-primary mb-1">Phone</div>
                    <a href="tel:+919121327392" className="text-muted-foreground hover:text-primary">
                      +91 9121327392
                    </a>
                  </div>
                </div>

                {/* EMAIL */}
                <div className="flex gap-4 items-start">
                  <div className="h-10 w-10 rounded-lg bg-gradient-hero text-primary-foreground grid place-items-center flex-shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-primary mb-1">Email</div>
                    <a href="mailto:aksharaschools2018@gmail.com" className="text-muted-foreground hover:text-primary">
                      aksharaschools2018@gmail.com
                    </a>
                  </div>
                </div>

                {/* OFFICE HOURS */}
                <div className="flex gap-4 items-start">
                  <div className="h-10 w-10 rounded-lg bg-gradient-hero text-primary-foreground grid place-items-center flex-shrink-0">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-primary mb-1">Office Hours</div>
                    <div className="text-muted-foreground">
                      Monday – Saturday<br />
                      8:30 AM – 5:30 PM IST
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CONTACT FORM */}
            <div className="bg-card rounded-2xl shadow-elegant p-10">
              <h3 className="font-display text-2xl font-bold text-primary mb-6">
                Send us a message
              </h3>

              <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Parent name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                  />
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="Phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                  />
                </div>

                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Email address"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                />

                <select 
                  name="grade"
                  value={formData.grade}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                >
                  <option value="">Grade of interest</option>
                  <option>Pre-Primary (Nursery–UKG)</option>
                  <option>Primary (Grades 1–5)</option>
                  <option>Middle School (Grades 6–8)</option>
                  <option>Senior Secondary (Grades 9–10)</option>
                </select>

                <textarea
                  name="message"
                  rows="4"
                  placeholder="Your message or question..."
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background resize-none"
                />

                <button
                  type="submit"
                  className="w-full bg-gradient-gold text-gold-foreground py-3 rounded-full font-semibold hover:scale-105 transition-transform flex items-center justify-center gap-2"
                >
                  <Send className="h-4 w-4" />
                  {submitted ? "Message sent! 🎉" : "Send Enquiry"}
                </button>
              </form>

              {submitted && (
                <div className="mt-4 p-4 bg-primary/10 text-primary rounded-lg text-sm">
                  Thank you! We'll get back to you soon.
                </div>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* MAP SECTION */}
      <section className="py-20 px-6 bg-cream">
        <div className="container mx-auto max-w-6xl">
          <h2 className="font-display text-3xl font-bold text-primary text-center mb-10">
            Find Us on the Map
          </h2>
          <div className="rounded-2xl overflow-hidden shadow-elegant h-96 bg-border">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3830.2516877833687!2d81.1109!3d16.71275!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a37e6f6f6f6f6f7%3A0x1234567890abcdef!2sAkshara%20School!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Akshara School Location"
            />
          </div>
        </div>
      </section>
    </Layout>
  );
}