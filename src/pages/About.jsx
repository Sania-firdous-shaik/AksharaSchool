import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import PageHero from "../components/PageHero";

import heroCampus from "../assets/hero-campus.jpeg";
import chairmanImage from "../assets/director.jpeg";
import campusArts from "../assets/campus-arts.jpeg";

import { Target, Eye, Heart, Award, Users, Lightbulb } from "lucide-react";

export default function About() {
  return (
    <Layout>
      <PageHero
        eyebrow="About Us"
        title="A legacy of learning, a future of leaders."
        subtitle="Eight years of shaping minds, hearts, and characters."
        image={heroCampus}
      />

      {/* OUR STORY */}
      <section className="py-20">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-gold uppercase tracking-[0.25em] text-xs font-semibold mb-3">
            Our Story
          </div>

          <h2 className="font-display text-4xl font-bold text-primary leading-tight mb-8">
            From a single classroom to a movement of excellence.
          </h2>

          <div className="mt-6 space-y-5 text-muted-foreground leading-relaxed text-lg">
            <p>
              Akshara School was founded in 2018 by a small group of educators who believed that
              every child deserved an education that was rigorous, joyful, and rooted in values.
              Starting with just fifteen students in a single classroom, we envisioned a school
              that would nurture not just minds, but hearts and characters.
            </p>
            <p>
              Today, with over 1000 students across pre-primary to senior secondary, Akshara stands
              as one of the most respected institutions in the region. Our growth has been fueled by
              an unwavering commitment to excellence, innovation, and the holistic development of
              every child.
            </p>
            <p>
              Every Aksharite leaves us not just with marks on a sheet — but with a mind that
              questions, a heart that cares, and a will that builds. This is the Akshara promise.
            </p>
          </div>
        </div>
      </section>

      {/* MISSION VISION VALUES */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-6 grid md:grid-cols-3 gap-6">
          {[
            {
              icon: Target,
              title: "Our Mission",
              text: "To deliver holistic education with strong values, fostering critical thinking, creativity, and compassion in every learner.",
            },
            {
              icon: Eye,
              title: "Our Vision",
              text: "To build ethical, confident, and globally-minded leaders who contribute meaningfully to society.",
            },
            {
              icon: Heart,
              title: "Our Values",
              text: "Integrity, curiosity, empathy, and respect for diversity form the foundation of everything we do.",
            },
          ].map((b) => (
            <div key={b.title} className="bg-card rounded-2xl p-8 shadow-soft hover:shadow-elegant transition-shadow">
              <div className="h-14 w-14 rounded-xl bg-gradient-hero text-primary-foreground grid place-items-center mb-5">
                <b.icon className="h-7 w-7" />
              </div>
              <h3 className="font-display text-2xl font-bold text-primary mb-3">
                {b.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {b.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY AKSHARA */}
      <section className="py-20">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center mb-12">
            <div className="text-gold uppercase tracking-[0.25em] text-xs font-semibold mb-3">
              What Makes Us Different
            </div>
            <h2 className="font-display text-4xl font-bold text-primary">
              The Akshara Advantage
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {[
              {
                icon: Award,
                title: "Proven Academic Excellence",
                text: "Consistent toppers in board exams, olympiads, and national competitions. 98% pass rate with 80% scoring above 75%.",
              },
              {
                icon: Users,
                title: "Holistic Development",
                text: "Beyond academics — we nurture leaders through sports, arts, debate, robotics, and community service.",
              },
              {
                icon: Lightbulb,
                title: "Innovation-Focused Learning",
                text: "STEM labs, design thinking workshops, coding from Grade 1, and real-world project-based learning.",
              },
              {
                icon: Heart,
                title: "Strong Value System",
                text: "Character education woven into every lesson. We raise empathetic, ethical citizens, not just accomplished students.",
              },
            ].map((item, i) => (
              <div key={i} className="flex gap-5">
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 rounded-lg bg-gradient-hero text-primary-foreground grid place-items-center">
                    <item.icon className="h-6 w-6" />
                  </div>
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-primary mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIRECTOR MESSAGE */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center mb-10">
            <div className="text-gold uppercase tracking-[0.25em] text-xs font-semibold mb-3">
              Message from the Director
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="flex justify-center md:justify-start">
              <img
                src={chairmanImage}
                alt="Director"
                className="w-full max-w-sm h-[380px] object-cover rounded-2xl shadow-elegant"
              />
            </div>

            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-6">
                "Education is not the filling of a pail, but the lighting of a fire."
              </h2>

              <div className="space-y-4 text-muted-foreground leading-relaxed mb-6">
                <p>
                  At Akshara, we believe that education is the most powerful tool for transformation.
                  Our commitment is to light the spark of curiosity in every child, nurturing their
                  unique talents and potential.
                </p>
                <p>
                  We focus on three pillars: Curiosity, Compassion, and Courage — fostering minds that
                  question, hearts that care, and wills that dare to make a difference.
                </p>
              </div>

              <p className="font-display text-lg text-primary font-semibold">
                — Paladugu Archana Chowdhary<br />
                <span className="text-sm text-muted-foreground font-normal">Director, Akshara School</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-primary mb-4">
            Be Part of Our Community
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Visit our campus and experience the Akshara difference. Meet our faculty, explore our facilities,
            and discover why families across the region choose us.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/admissions"
              className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold hover:bg-primary-light transition-colors"
            >
              Apply for Admissions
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