import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground mt-20">

      <div className="container mx-auto px-6 py-16 grid md:grid-cols-4 gap-12">

        {/* About */}
        <div>
          <div className="font-display text-2xl font-bold mb-4">
            Akshara School of Excellence
          </div>
          <p className="text-sm text-primary-foreground/80 leading-relaxed mb-6">
            Nurturing curious minds, compassionate hearts, and confident futures since 2018.
          </p>

          <div className="flex gap-3">
            <a
              href="https://www.facebook.com/p/Eluru-Akshara-schools-100091301386090/"
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 w-10 rounded-full bg-primary-foreground/10 hover:bg-gold hover:text-gold-foreground grid place-items-center transition-colors"
              aria-label="Facebook"
            >
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>

            <a
              href="https://www.instagram.com/popular/akshara-school-eluru/"
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 w-10 rounded-full bg-primary-foreground/10 hover:bg-gold hover:text-gold-foreground grid place-items-center transition-colors"
              aria-label="Instagram"
            >
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>

            <a
              href="https://www.youtube.com/channel/UC6TKhN4gY8cV9iPNxOc4m_g"
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 w-10 rounded-full bg-primary-foreground/10 hover:bg-gold hover:text-gold-foreground grid place-items-center transition-colors"
              aria-label="YouTube"
            >
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Explore */}
        <div>
          <h4 className="font-display font-bold text-gold mb-6 text-sm uppercase tracking-widest">
            Explore
          </h4>
          <ul className="space-y-3 text-sm">
            <li>
              <Link to="/about" className="text-primary-foreground/70 hover:text-gold transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/academics" className="text-primary-foreground/70 hover:text-gold transition-colors">
                Academics
              </Link>
            </li>
            <li>
              <Link to="/campus-life" className="text-primary-foreground/70 hover:text-gold transition-colors">
                Campus Life
              </Link>
            </li>
            <li>
              <Link to="/admissions" className="text-primary-foreground/70 hover:text-gold transition-colors">
                Admissions
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-primary-foreground/70 hover:text-gold transition-colors">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Programs */}
        <div>
          <h4 className="font-display font-bold text-gold mb-6 text-sm uppercase tracking-widest">
            Programs
          </h4>
          <ul className="space-y-3 text-sm text-primary-foreground/70">
            <li>Pre-Primary (Nursery–UKG)</li>
            <li>Primary (Grades 1–5)</li>
            <li>Middle School (Grades 6–8)</li>
            <li>Senior Secondary (Grades 9–10)</li>
            <li>CBSE Curriculum</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display font-bold text-gold mb-6 text-sm uppercase tracking-widest">
            Reach Us
          </h4>
          <ul className="space-y-4 text-sm text-primary-foreground/80">
            <li className="flex gap-3 items-start">
              <MapPin className="h-5 w-5 text-gold flex-shrink-0 mt-0.5" />
              <span>
                Door No 2B, Near Athidhi International Hotel,<br />
                Gubbala Vari Street, RR Peta,<br />
                Eluru, Andhra Pradesh 534002
              </span>
            </li>
            <li className="flex gap-3 items-center">
              <Phone className="h-5 w-5 text-gold flex-shrink-0" />
              <a href="tel:+919121327392" className="hover:text-gold transition-colors">
                +91 9121327392
              </a>
            </li>
            <li className="flex gap-3 items-center">
              <Mail className="h-5 w-5 text-gold flex-shrink-0" />
              <a href="mailto:aksharaschools2018@gmail.com" className="hover:text-gold transition-colors">
                aksharaschools2018@gmail.com
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Divider */}
      <div className="border-t border-primary-foreground/10" />

      {/* Bottom Bar */}
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-primary-foreground/60">
            © {currentYear} Akshara School. All rights reserved.
          </p>
          <p className="text-xs text-primary-foreground/60">
            Crafted with care for tomorrow's leaders.
          </p>
        </div>
      </div>

    </footer>
  );
}