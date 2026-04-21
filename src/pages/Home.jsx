import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Heart,
  Trophy,
  Sparkles,
  BookOpen,
  Users,
  Target,
} from "lucide-react";

import hero1 from "../assets/hero-students.jpeg";
import hero2 from "../assets/hero-campus.jpeg";
import hero3 from "../assets/hero-classroom.jpeg";
import hero4 from "../assets/hero-lab.jpeg";
import hero5 from "../assets/hero-new.jpeg";
import hero6 from "../assets/hero-new1.jpeg";
import campus2 from "../assets/campus-arts.jpeg";

const slides = [
  {
    image: hero1,
    title: "Where Young Minds Find Their Voice",
    subtitle: "For over eight years, Akshara has nurtured curious learners into confident, compassionate citizens of the world.",
    link: "/about",
    buttonText: "Discover Our Story"
  },
  {
    image: hero2,
    title: "A Home Away From Home",
    subtitle: "Vibrant classrooms, modern labs, and lush green spaces designed for joyful learning.",
    link: "/campus-life",
    buttonText: "Tour the Campus",
    label: "A CAMPUS THAT INSPIRES"
  },
  {
    image: hero3,
    title: "Curriculum That Awakens Curiosity",
    subtitle: "A future-ready CBSE curriculum blending strong fundamentals with creativity and inquiry.",
    link: "/academics",
    buttonText: "Explore Academics",
    label: "EXCELLENCE IN ACADEMICS"
  },
  {
    image: hero4,
    title: "Learning That Goes Beyond Books",
    subtitle: "STEM labs, arts, sports, and life-skills — every Aksharite grows in every dimension.",
    link: "/admissions",
    buttonText: "Apply Now",
    label: "BEYOND THE CLASSROOM"
  },
  {
    image: hero6,
    title: "Celebrating Student Achievements",
    subtitle: "Our students consistently shine in academics, sports, and co-curricular competitions at every level.",
    link: "/academics",
    buttonText: "View Achievements",
    label: "EXCELLENCE IN ACTION"
  },
  {
    image: hero5,
    title: "A Culture of Success and Growth",
    subtitle: "Building confident futures through holistic education and values.",
    link: "/about",
    buttonText: "Learn Our Story",
    label: "PRIDE OF AKSHARA"
  }
];


export default function Home() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <Layout>
      {/* HERO CAROUSEL */}
      <section className="relative h-[90vh] overflow-hidden">
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === index ? "opacity-100" : "opacity-0"
              }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-overlay" />

            <div className="absolute inset-0 flex items-center px-6">
              <div className="max-w-2xl text-primary-foreground">
                {slide.label && (
                  <div className="text-gold uppercase tracking-[0.25em] text-xs font-semibold mb-3">
                    {slide.label}
                  </div>
                )}
                <h1 className="text-5xl md:text-6xl font-bold font-display leading-tight">
                  {slide.title}
                </h1>
                <p className="mt-4 text-lg max-w-xl leading-relaxed">
                  {slide.subtitle}
                </p>

                <Link
                  to={slide.link}
                  className="inline-block mt-6 bg-gradient-gold text-gold-foreground px-8 py-3 rounded-full font-semibold shadow-gold hover:scale-105 transition-transform"
                >
                  {slide.buttonText}
                </Link>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={() => setIndex((index - 1 + slides.length) % slides.length)}
          className="absolute left-6 top-1/2 -translate-y-1/2 text-primary-foreground hover:text-gold transition-colors z-10"
          aria-label="Previous slide"
        >
          <ChevronLeft size={40} />
        </button>

        <button
          onClick={() => setIndex((index + 1) % slides.length)}
          className="absolute right-6 top-1/2 -translate-y-1/2 text-primary-foreground hover:text-gold transition-colors z-10"
          aria-label="Next slide"
        >
          <ChevronRight size={40} />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all ${i === index ? "bg-gold w-6" : "bg-primary-foreground/50 w-2 hover:bg-primary-foreground"
                }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* HIGHLIGHTS - 4 PILLARS */}
      <section className="py-20 px-6 bg-cream">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: BookOpen,
                title: "Holistic Curriculum",
                text: "CBSE-aligned learning with real-world projects, critical thinking, and digital literacy."
              },
              {
                icon: Heart,
                title: "Values First",
                text: "Every Aksharite is nurtured with empathy, integrity, and respect for diversity."
              },
              {
                icon: Trophy,
                title: "Proven Results",
                text: "Consistent toppers in board exams, olympiads, sports tournaments, and arts."
              },
              {
                icon: Sparkles,
                title: "Future-Ready",
                text: "STEM labs, robotics, design thinking, and global exchange programs."
              },
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-soft hover:shadow-elegant transition-shadow">
                <div className="h-12 w-12 rounded-xl bg-gradient-hero text-primary-foreground grid place-items-center mb-5">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-primary mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <img
              src={hero2}
              alt="About Akshara"
              className="rounded-2xl shadow-elegant w-full h-[380px] object-cover"
            />
            <div>
              <div className="text-gold uppercase tracking-[0.25em] text-xs font-semibold mb-3">
                Our Legacy
              </div>
              <h2 className="font-display text-4xl font-bold text-primary leading-tight mb-4">
                A modest dream that grew into a movement.
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                What began in 2018 as a small classroom of fifteen children has today blossomed into one of the region's most respected CBSE institutions. At Akshara — meaning "the imperishable" — we believe education is the one gift that endures forever.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Our pedagogy weaves together rigor and joy, tradition and innovation, individuality and community.
              </p>
              <Link
                to="/about"
                className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold hover:bg-primary-light transition-colors"
              >
                Read Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CAMPUS HIGHLIGHTS */}
      <section className="py-20 px-6 bg-cream">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <div className="text-gold uppercase tracking-[0.25em] text-xs font-semibold mb-3">
              Inside Akshara
            </div>
            <h2 className="font-display text-4xl font-bold text-primary">
              A Vibrant World of Learning
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                image: hero2,
                title: "Campus Life",
                text: "Efforts have been made to retain the feel of a homely atmosphere.",
                link: "/campus-life"
              },
              {
                image: campus2,
                title: "Our Values",
                text: "Every Aksharite is nurtured with values that last a lifetime.",
                link: "/about"
              },
              {
                image: hero3,
                title: "Results & Achievements",
                text: "An institution that has created several achievers and winners.",
                link: "/academics"
              },
            ].map((item, i) => (
              <Link
                key={i}
                to={item.link}
                className="group bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-elegant transition-shadow"
              >
                <div className="h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-primary mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {item.text}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="py-20 px-6 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: "8+", label: "Years of Legacy" },
              { number: "1000+", label: "Happy Students" },
              { number: "70+", label: "Expert Faculty" },
              { number: "98%", label: "Board Pass Rate" },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-gold font-display text-5xl font-bold mb-2">
                  {stat.number}
                </div>
                <p className="text-primary-foreground/80 text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-6 text-center">
        <div className="container mx-auto max-w-3xl">
          <div className="text-gold uppercase tracking-[0.25em] text-xs font-semibold mb-3">
            Admissions 2026–2027
          </div>
          <h2 className="font-display text-4xl font-bold text-primary mb-4">
            Give Your Child a Head Start
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Limited seats available across all grades. Schedule a campus visit or begin your application today.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/admissions"
              className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold hover:bg-primary-light transition-colors"
            >
              Apply Now
            </Link>
            <Link
              to="/contact"
              className="border-2 border-primary text-primary px-8 py-3 rounded-full font-semibold hover:bg-cream transition-colors"
            >
              Schedule a Visit
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}