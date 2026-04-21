import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import heroClassroom from "../assets/hero-classroom.jpeg";
import heroLab from "../assets/hero-lab.jpeg";

import {
  BookOpen,
  FlaskConical,
  Globe2,
  Palette,
  Code2,
  Music,
  Award,
  Target,
} from "lucide-react";

const stages = [
  {
    name: "Pre-Primary",
    grades: "Nursery – UKG",
    text: "Play-based learning focusing on phonics, early numeracy, motor skills, creativity, and storytelling.",
    icon: "🎨",
  },
  {
    name: "Primary",
    grades: "Grades 1 – 5",
    text: "Strong foundation in literacy, mathematics, environmental studies, and arts.",
    icon: "📚",
  },
  {
    name: "Middle School",
    grades: "Grades 6 – 8",
    text: "STEM education, social sciences, coding fundamentals, and co-curricular activities.",
    icon: "🔬",
  },
  {
    name: "Senior Secondary",
    grades: "Grades 9 – 10",
    text: "Focused CBSE curriculum with streams and board exam preparation.",
    icon: "🎓",
  },
];

const features = [
  { icon: BookOpen, title: "CBSE Curriculum", text: "Concept-based learning aligned with NEP 2020 and real-world applications." },
  { icon: FlaskConical, title: "STEM & Robotics", text: "State-of-the-art labs with hands-on experiments and innovation projects." },
  { icon: Globe2, title: "Global Exposure", text: "MUN participation, cultural exchange programs, and international perspectives." },
  { icon: Palette, title: "Visual Arts", text: "Painting, sculpture, digital art, and regular exhibitions." },
  { icon: Code2, title: "Computer Science", text: "Coding, AI basics, data science from early grades." },
  { icon: Music, title: "Performing Arts", text: "Music, dance, theatre training, and annual performances." },
];

const achievements = [
  "Board Toppers in Science and Humanities",
  "National Olympiad Medal Winners",
  "Inter-School Sports Champions",
  "State-Level Debate Competition Winners",
  "STEM Innovation Challenge Finalists",
  "Art & Design Exhibition Showcase",
];

export default function Academics() {
  return (
    <Layout>
      <PageHero
        eyebrow="Academics"
        title="Curriculum that awakens curiosity"
        subtitle="A CBSE journey from playful beginnings to confident graduates."
        image={heroClassroom}
      />

      {/* INTRO */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="text-gold uppercase tracking-[0.25em] text-xs font-semibold mb-3">
            Our Approach
          </div>
          <h2 className="font-display text-4xl font-bold text-primary mb-6">
            Rigorous Learning with Joyful Engagement
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            At Akshara, we believe that learning happens best when curiosity is nurtured and joy is
            preserved. Our curriculum balances strong fundamentals with creative exploration, preparing
            students for board exams while igniting a lifelong love for learning.
          </p>
        </div>
      </section>

      {/* LEARNING STAGES */}
      <section className="py-20 px-6 bg-cream">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <div className="text-gold uppercase tracking-[0.25em] text-xs font-semibold mb-3">
              Learning Journey
            </div>
            <h2 className="font-display text-4xl font-bold text-primary">
              Four Stages of Growth
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stages.map((s, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-soft hover:shadow-elegant transition-shadow">
                <div className="text-4xl mb-4">{s.icon}</div>
                <h3 className="font-display text-xl font-bold text-primary mb-2">{s.name}</h3>
                <p className="text-gold text-xs font-semibold tracking-wider mb-4">{s.grades}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KEY FEATURES */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <div className="text-gold uppercase tracking-[0.25em] text-xs font-semibold mb-3">
              Beyond the Textbook
            </div>
            <h2 className="font-display text-4xl font-bold text-primary">
              Six Pillars of Excellence
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div key={i} className="bg-card p-8 rounded-2xl shadow-soft hover:shadow-elegant transition-shadow border border-border">
                <div className="h-12 w-12 rounded-lg bg-gradient-hero text-primary-foreground grid place-items-center mb-5">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-bold text-primary mb-3">
                  {f.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {f.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STUDENT ACHIEVEMENTS */}
      <section className="py-20 px-6 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <div className="text-gold uppercase tracking-[0.25em] text-xs font-semibold mb-3">
              Recognition & Success
            </div>
            <h2 className="font-display text-4xl font-bold">
              Our Students Shine
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-10">
            {achievements.map((achievement, i) => (
              <div key={i} className="flex gap-4 items-start">
                <Award className="h-5 w-5 text-gold flex-shrink-0 mt-1" />
                <span className="text-lg leading-relaxed">{achievement}</span>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-primary-foreground/90 mb-6">
              Year after year, our students achieve academic excellence while developing as confident,
              compassionate individuals.
            </p>
          </div>
        </div>
      </section>

      {/* CBSE PROMISE */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <img
              src={heroLab}
              alt="STEM Learning"
              className="rounded-2xl shadow-elegant w-full h-[380px] object-cover"
            />
            <div>
              <div className="text-gold uppercase tracking-[0.25em] text-xs font-semibold mb-3">
                Academic Excellence
              </div>
              <h2 className="font-display text-3xl font-bold text-primary mb-6 leading-tight">
                CBSE-Aligned with Real-World Relevance
              </h2>
              <div className="space-y-4 text-muted-foreground mb-8">
                <p>
                  Our curriculum strictly follows CBSE guidelines while infusing real-world projects,
                  critical thinking exercises, and hands-on experiments that go beyond rote learning.
                </p>
                <p>
                  Students master core concepts through interactive sessions, collaborative learning,
                  and regular assessments that provide meaningful feedback.
                </p>
                <p>
                  With a 98% board pass rate and consistent toppers, we prove that rigorous academics
                  and student well-being can flourish together.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold hover:bg-primary-light transition-colors"
              >
                Schedule a Campus Tour
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}