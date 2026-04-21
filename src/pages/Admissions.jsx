import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import heroStudents from "../assets/hero-students.jpeg";
import { CheckCircle2, Users, Award, Heart, Zap } from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "Academic Excellence",
    text: "98% board pass rate with consistent toppers in science and humanities streams."
  },
  {
    icon: Users,
    title: "Experienced Faculty",
    text: "70+ dedicated educators committed to holistic student development."
  },
  {
    icon: Heart,
    title: "Holistic Growth",
    text: "Beyond academics — sports, arts, STEM, and character development."
  },
  {
    icon: Zap,
    title: "Modern Facilities",
    text: "State-of-the-art labs, smart classrooms, and innovation spaces."
  },
  {
    icon: Award,
    title: "Strong Results",
    text: "Students excel in board exams, olympiads, and national competitions."
  },
  {
    icon: Heart,
    title: "Safe Environment",
    text: "Well-maintained campus with trained staff and student well-being protocols."
  },
];

const documents = [
  "Birth certificate",
  "Transfer certificate",
  "Report card (last 2 years)",
  "Aadhaar copies (parents + child)",
  "Recent passport-size photographs",
  "Address proof",
];

const grades = [
  { name: "Pre-Primary", range: "Nursery–UKG" },
  { name: "Primary", range: "Grades 1–5" },
  { name: "Middle School", range: "Grades 6–8" },
  { name: "Senior Secondary", range: "Grades 9–10" },
];

export default function Admissions() {
  return (
    <Layout>
      <PageHero
        eyebrow="Admissions 2026–2027"
        title="Begin your child's Akshara journey"
        subtitle="Limited seats available across all grades. We welcome families who share our vision of holistic education."
        image={heroStudents}
      />

      {/* INTRO */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="text-gold uppercase tracking-[0.25em] text-xs font-semibold mb-3">
            Admissions 2026–2027
          </div>
          <h2 className="font-display text-4xl font-bold text-primary mb-6">
            Open for All Grades
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-6">
            Akshara welcomes bright, curious, and value-driven students who are ready to grow
            academically and personally. Our admissions process is transparent and student-centric.
          </p>

          <div className="grid md:grid-cols-4 gap-4">
            {grades.map((grade, i) => (
              <div key={i} className="bg-cream p-6 rounded-xl border border-border">
                <div className="font-display text-xl font-bold text-primary mb-1">{grade.name}</div>
                <div className="text-gold text-xs font-semibold">{grade.range}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 px-6 bg-cream">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <div className="text-gold uppercase tracking-[0.25em] text-xs font-semibold mb-3">
              Why Families Choose Us
            </div>
            <h2 className="font-display text-4xl font-bold text-primary">
              Six Reasons to Choose Akshara
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reasons.map((reason, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-soft hover:shadow-elegant transition-shadow">
                <div className="h-12 w-12 rounded-lg bg-gradient-hero text-primary-foreground grid place-items-center mb-5">
                  <reason.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-bold text-primary mb-3">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {reason.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ADMISSIONS PROCESS */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <div className="text-gold uppercase tracking-[0.25em] text-xs font-semibold mb-3">
              Our Process
            </div>
            <h2 className="font-display text-4xl font-bold text-primary">
              Simple & Transparent Admissions
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                step: "01",
                title: "Application",
                text: "Fill out the admissions form online or visit our campus to collect it."
              },
              {
                step: "02",
                title: "Entrance Test (if applicable)",
                text: "For Grades 1-10, a simple assessment to understand the child's learning level."
              },
              {
                step: "03",
                title: "Parent-Child Interview",
                text: "Meet our admissions team to discuss your child's background and learning goals."
              },
              {
                step: "04",
                title: "Campus Tour",
                text: "Explore our facilities, meet faculty, and experience the Akshara environment."
              },
              {
                step: "05",
                title: "Decision & Confirmation",
                text: "Receive admission decision and complete enrollment with document submission."
              },
            ].map((item, i) => (
              <div key={i} className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 rounded-full bg-gradient-hero text-primary-foreground grid place-items-center font-display font-bold">
                    {item.step}
                  </div>
                </div>
                <div className="flex-grow">
                  <h3 className="font-display text-lg font-bold text-primary mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOCUMENTS REQUIRED */}
      <section className="py-20 px-6 bg-cream">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-10">
            <div className="text-gold uppercase tracking-[0.25em] text-xs font-semibold mb-3">
              Enrollment
            </div>
            <h2 className="font-display text-3xl font-bold text-primary">
              Documents Required
            </h2>
          </div>

          <div className="bg-white p-10 rounded-2xl shadow-elegant">
            <ul className="space-y-4">
              {documents.map((item, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground text-lg">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-3xl text-center">
          <div className="text-gold uppercase tracking-[0.25em] text-xs font-semibold mb-3">
            Ready to Join?
          </div>
          <h2 className="font-display text-3xl font-bold text-primary mb-6">
            Take the Next Step
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            We'd love to meet your family and show you why Akshara is the perfect fit for your child's growth.
            Reach out today!
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/contact"
              className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold hover:bg-primary-light transition-colors"
            >
              Start Your Application
            </Link>
            <Link
              to="/contact"
              className="border-2 border-primary text-primary px-8 py-3 rounded-full font-semibold hover:bg-cream transition-colors"
            >
              Schedule a Campus Visit
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}