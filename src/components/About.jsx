import React from "react";
import "./About.css";
import stephenPhoto from "../assets/teammembers/stephen.jpg";
import editor1Photo from "../assets/teammembers/fortune.jpg";
import editor2Photo from "../assets/teammembers/BRIGHTENS.png";

const team = [
  { name: "Stephen Godwin", role: "Founder & Lead Photographer", bio: "The creative mind behind StephenVisual, bringing a thoughtful eye and a personal approach to every frame.", photo: stephenPhoto },
  { name: "Fortune Nnadi", role: "Photo Editor", bio: "Part of the creative team, contributing care and precision to the finishing of every image.", photo: editor1Photo },
  { name: "Brightens Studio", role: "Creative Collaborator", bio: "A valued creative connection contributing experience and a collaborative eye to visual storytelling.", photo: editor2Photo },
];

const About = () => (
  <section className="about-section">
    <div className="about-intro">
      <span className="eyebrow">THE PERSON BEHIND THE FRAME</span>
      <h2>Made with an eye<br /><em>for what matters.</em></h2>
      <p>StephenVisual is the photography and visual storytelling identity of Stephen Godwin. Built around a love for meaningful images, the work brings together people, places and moments with care, creativity and intention.</p>
      <p>From celebrations and portraits to brand imagery, every assignment is approached as its own story — never just another picture.</p>
    </div>
    <div className="about-philosophy">
      <span className="eyebrow">OUR PHILOSOPHY</span>
      <h3>Honest moments.<br />Considered craft.</h3>
      <p>We believe the strongest photographs feel genuine. The goal is to create imagery that looks beautiful today and still means something years from now.</p>
    </div>
    <div className="team-heading"><span className="eyebrow">THE CREATIVE CIRCLE</span><h3>People behind the work</h3></div>
    <div className="team-members">
      {team.map((member) => (
        <article className="team-member" key={member.name}>
          <img src={member.photo} alt={member.name} loading="lazy" />
          <h3>{member.name}</h3><p className="role">{member.role}</p><p>{member.bio}</p>
        </article>
      ))}
    </div>
  </section>
);

export default About;
