import { ArrowDown, ArrowUp, ArrowUpRight, ChartPie, Download, Gauge, Phone } from "lucide-react";
import Image from "next/image";
import { experiences } from "@/public/content/experiences";
import { latestArticles } from "./articles";
import { blog, featured, github, linkedin, profile, resume } from "./profile";
import Sketch from "./Sketch";

const external = { target: "_blank", rel: "noopener noreferrer" };

function shortDate(date: string) {
  const [month, year] = date.split(", ");
  return year ? month.slice(0, 3) + " " + year : date;
}

export const revalidate = 604800;
export default async function Home() {
  const articles = await latestArticles();
  return (
    <main id="top">
      <script type="application/ld+json">{JSON.stringify(profile(articles)).replace(/</g, "\\u003c")}</script>
      <header>
        <a className="brand" href="#top">
          <Image src="/mohsen.jpeg" alt="" width={38} height={38} />
          Mohsen Fallahnejad
        </a>
        <nav>
          <a {...external} className="blog" href={blog}>
            Blog <ArrowUpRight size={16} />
          </a>
          <a href="#projects">Work</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="resume" href={resume} download>
          Resume <Download size={16} />
        </a>
      </header>
      <div className="hero">
        <div>
          <a className="status" href="#contact">
            Available for work
          </a>
          <h1>
            Frontend
            <br />
            Engineer<span>.</span>
          </h1>
          <p>
            I'm <strong>Mohsen</strong>, a frontend team lead at MilliPay. I build fast, accessible interfaces with
            React, Next.js, and TypeScript.
          </p>
          <div className="actions">
            <a className="primary" href="#projects">
              View work <ArrowDown size={18} />
            </a>
            <a {...external} href={github}>
              GitHub <ArrowUpRight size={16} />
            </a>
            <a {...external} href={linkedin}>
              LinkedIn <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <Sketch />
      </div>
      <section id="experience">
        <div className="heading career-heading">
          <h2>Experience</h2>
          <a href={resume} download>
            Download resume <Download size={16} />
          </a>
        </div>
        <ol className="career">
          {experiences.map(({ company, description, startDate, endDate }) => (
            <li key={company}>
              <h3>{company}</h3>
              <span>{description}</span>
              <small>
                {shortDate(startDate)} – {shortDate(endDate)}
              </small>
            </li>
          ))}
        </ol>
      </section>
      <section id="writing">
        <div className="heading">
          <h2>Writing on Bitlyst</h2>
          <a {...external} href={blog + "/posts"}>
            All articles <ArrowUpRight size={17} />
          </a>
        </div>
        {articles.map(({ link, title, date }) => (
          <a key={link} {...external} className="article" href={link}>
            {title}
            <small>
              <time dateTime={date}>
                {new Date(date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                  timeZone: "UTC",
                })}
              </time>
            </small>
            <ArrowUpRight size={18} />
          </a>
        ))}
      </section>
      <section id="projects">
        <div className="heading">
          <h2>Selected work</h2>
          <a {...external} href={github + "?tab=repositories"}>
            All projects <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="grid">
          {featured.map(({ name: id, label: name, demo, repo }) => {
            const finance = name === "Qistly";
            const call = name === "Knock";
            return (
              <article key={name}>
                <a {...external} className={`preview ${id}`} href={demo} aria-label={"Launch " + name}>
                  <div aria-hidden="true" className="mock">
                    <b>
                      {call ? <Phone /> : finance ? <ChartPie /> : <Gauge />}
                      {name}
                      <small>{call ? "Status　 Share link" : "Overview　 History　 Settings"}</small>
                    </b>
                    <div className="panel">
                      {call ? "Mohsen’s availability" : finance ? "Total outstanding" : "My garage"}
                      <strong>{call ? "Call me" : finance ? "$12,480.00" : "Mazda 3"}</strong>
                      {call ? (
                        <>
                          <hr />
                          Phone　　 FaceTime　　 WhatsApp
                          <hr />
                        </>
                      ) : finance ? (
                        <div className="bars">
                          {[38, 55, 49, 69, 60, 78, 88, 100].map((h) => (
                            <i key={h} style={{ height: h + "%" }} />
                          ))}
                        </div>
                      ) : (
                        <>
                          <hr />
                          Oil change　 ·　 Due in 1,200 km
                          <hr />
                          Brake inspection　 ·　 Up to date
                        </>
                      )}
                    </div>
                  </div>
                </a>
                <div className="heading">
                  <h3>
                    <a {...external} href={demo}>
                      {name}
                      <ArrowUpRight size={21} />
                    </a>
                  </h3>
                  <a {...external} href={repo}>
                    Source <ArrowUpRight size={15} />
                  </a>
                </div>
                <p>
                  {call
                    ? "Share your availability with one link so friends know when and how to call."
                    : finance
                      ? "Track loan balances, monthly installments, and recurring payments."
                      : "Keep a service history for each vehicle and see when maintenance is due."}
                </p>
                <small className="technologies">
                  <span>Next.js</span> <span>TypeScript</span>{" "}
                  {call ? (
                    <span>Redis</span>
                  ) : finance ? (
                    <span>Neon Postgres</span>
                  ) : (
                    <>
                      <span>Prisma</span> <span>PostgreSQL</span>
                    </>
                  )}
                </small>
              </article>
            );
          })}
        </div>
      </section>
      <section id="contact">
        <h2>Get in touch</h2>
        <a className="email" href="mailto:hi@themohsen.me">
          hi@themohsen.me <ArrowUpRight />
        </a>
        <footer>
          <a {...external} href={github}>
            GitHub
          </a>
          <a {...external} href={linkedin}>
            LinkedIn
          </a>
          <a {...external} href="https://x.com/themohsenme">
            X
          </a>
          <a href="#top">
            Back to top <ArrowUp size={16} />
          </a>
        </footer>
      </section>
    </main>
  );
}
