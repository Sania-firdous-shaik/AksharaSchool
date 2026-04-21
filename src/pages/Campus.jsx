import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import PageHero from "../components/PageHero";

import campusLibrary from "../assets/campus-library.jpeg";
import campusSports from "../assets/campus-sports.jpeg";
import campusArts from "../assets/campus-arts.jpeg";
import heroLab from "../assets/hero-lab.jpeg";
import heroCampus from "../assets/hero-campus.jpeg";
import heroClassroom from "../assets/hero-classroom.jpeg";

import { MapPin, Users, Leaf, Trophy } from "lucide-react";

const gallery = [
  {
    img: campusSports,
    title: "Sports & Athletics",
    text: "Playgrounds, athletics track, indoor courts for competitions.",
    icon: Trophy,
  },
  {
    img: campusLibrary,
    title: "Libraries & Learning Spaces",
    text: "Books, digital resources, and cozy reading programs.",
    icon: MapPin,
  },
  {
    img: campusArts,
    title: "Arts & Culture",
    text: "Music, dance, theatre studios, and exhibition halls.",
    icon: Users,
  },
  {
    img: heroLab,
    title: "Science Labs",
    text: "Physics, Chemistry, Biology and Robotics labs.",
    icon: MapPin,
  },
  {
    img: heroClassroom,
    title: "Smart Classrooms",
    text: "Digital boards and interactive learning spaces.",
    icon: Users,
  },
  {
    img: heroCampus,
    title: "Eco Campus",
    text: "Green, clean and peaceful learning environment.",
    icon: Leaf,
  },
];

const highlights = [
  {
    icon: Trophy,
    title: "Sports Facilities",
    text: "Modern facilities for cricket, basketball, badminton, and athletics."
  },
  {
    icon: Users,
    title: "Community Spaces",
    text: "Auditoriums, cafeteria, and recreation areas for holistic growth."
  },
  {
    icon: Leaf,
    title: "Green Campus",
    text: "Sustainable practices, gardens, and nature spaces for learning."
  },
];

export default function Campus() {
  return (
    <Layout>
      <PageHero
        eyebrow="Campus Life"
        title="A homely campus, a world of possibility"
        subtitle="Every corner is designed to spark curiosity and joy."
        image={campusSports}
      />

      {/* INTRO */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="text-gold uppercase tracking-[0.25em] text-xs font-semibold mb-3">
            Our Space
          </div>
          <h2 className="font-display text-4xl font-bold text-primary mb-6">
            A Campus That Inspires
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Our sprawling campus in Eluru has been thoughtfully designed to create an environment
            where learning flourishes. From state-of-the-art labs to lush green spaces, every facility
            serves a purpose: nurturing confident, compassionate learners.
          </p>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="py-20 px-6 bg-cream">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8">
            {highlights.map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-soft">
                <div className="h-12 w-12 rounded-lg bg-gradient-hero text-primary-foreground grid place-items-center mb-5">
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

      {/* GALLERY */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <div className="text-gold uppercase tracking-[0.25em] text-xs font-semibold mb-3">
              Explore Our Facilities
            </div>
            <h2 className="font-display text-4xl font-bold text-primary">
              Six Reasons to Love Our Campus
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gallery.map((g, i) => (
              <div 
                key={i} 
                className="group bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-elegant transition-all hover:-translate-y-1"
              >
                <div className="h-56 overflow-hidden">
                  <img 
                    src={g.img} 
                    alt={g.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-bold text-primary mb-2">
                    {g.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {g.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto max-w-3xl text-center">
          <div className="text-gold uppercase tracking-[0.25em] text-xs font-semibold mb-3">
            Experience Akshara
          </div>
          <h2 className="font-display text-4xl font-bold mb-4">
            Walk Our Halls, Feel Our Spirit
          </h2>
          <p className="text-primary-foreground/90 text-lg mb-8 leading-relaxed">
            A guided campus tour is the best way to experience the Akshara difference.
            Meet our faculty, explore our facilities, and discover why our community is special.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/contact"
              className="bg-gold text-gold-foreground px-8 py-3 rounded-full font-semibold hover:scale-105 transition-transform"
            >
              Schedule a Visit
            </Link>
            <Link
              to="/admissions"
              className="border-2 border-primary-foreground text-primary-foreground px-8 py-3 rounded-full font-semibold hover:bg-primary-foreground/10 transition-colors"
            >
              Apply for Admissions
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}