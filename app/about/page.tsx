import type { Metadata } from "next";
import { Camera, Mail, MapPin } from "lucide-react";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About ElecSoc" title="Technology is more accessible when nobody has to explore it alone." description="Formed in 1990 within UCD's School of Electrical & Electronic Engineering, ElecSoc has grown into a campus-wide community for practical technology and industry connection." />
      <section className="section inner-section"><div className="shell about-grid">
        <div className="prose-block"><p className="eyebrow">Our purpose</p><h2>Educate. Connect. Innovate.</h2><p>We create opportunities for students to gain hands-on experience, meet people across the technology sector and experiment with ideas outside the classroom.</p><p>Undergraduate, postgraduate and students from every course are welcome. Experience is optional; curiosity is the useful part.</p></div>
        <div className="contact-card"><p className="eyebrow eyebrow-light">Reach the committee</p><a href="mailto:eleceng.society@ucd.ie"><Mail size={19} /><span><small>Email</small>eleceng.society@ucd.ie</span></a><a href="https://www.instagram.com/ucd.elecsoc" target="_blank" rel="noreferrer"><Camera size={19} /><span><small>Instagram</small>@ucd.elecsoc</span></a><div><MapPin size={19} /><span><small>Society room</small>Room 226, Engineering & Materials Science Centre, UCD Belfield</span></div></div>
      </div></section>
    </>
  );
}
