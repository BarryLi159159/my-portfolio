import React from "react";
import Projects from "./sections/Projects";
import portrait from "./portrait.jpg";
import demo from "./sections/assets/human2locoman.mp4";
import dittoDemo from "./sections/assets/ditto-x.mp4";
import deformx from "./sections/assets/deformx.mp4";
import "./portfolio.css";

function Profile() {
  return <header id="home">
    <div>
      <h1>Chenhao Li</h1>
      <p>I am a research intern at the <a href="https://svl.stanford.edu/">Stanford Vision and Learning Lab</a> in Jiajun Wu’s group.<br/>I work on loco-manipulation. I study how robots can learn coordinated movements from human demonstrations.</p>
      <p>I earned my M.S. from <a href="https://www.cmu.edu/">Carnegie Mellon University</a> and my B.S. from <a href="https://www.wpi.edu/">Worcester Polytechnic Institute</a>, both in mechanical engineering. Previously, I worked on humanoid whole-body control at <a href="https://www.unitree.com/">Unitree Robotics</a> and robot safety evaluation at SafeWorld Robotics.</p>
      <nav aria-label="Contact and CV">
        <a href="mailto:BarryLi159@outlook.com">Email</a>
        <a download="Chenhao-Li-CV.pdf" href={process.env.PUBLIC_URL+"/Chenhao-Li-CV.pdf"}>CV</a>
        <a href="https://github.com/BarryLi159159">GitHub</a>
        <a href="https://www.linkedin.com/in/chenhaoli0369/">LinkedIn</a>
      </nav>
    </div>
    <img src={portrait} alt="Chenhao Li"/>
  </header>;
}

function OngoingResearch({title, children}) {
  return <article className="publication ongoing">
    <div><em>Under Review at RSS 2027</em></div>
    <div>
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  </article>;
}

function Publication({media,title,authors,venue,workshops,paper,website,code,post,highlight,children}) {
  return <article className="publication">
    <div className="media">{media}</div>
    <div>
      <h3>{title}</h3>
      {authors && <div className="authors">{authors}</div>}
      <div className="venue"><em>{venue}</em></div>
      {workshops && <div className="workshops"><em>{workshops}</em></div>}
      {paper && <div className="links">
        <a href={paper}>paper</a> | <a href={website}>website</a>{code && <> | <a href={code}>code</a></>}{post && <> | <a href={post}>X</a></>}
      </div>}
      <p><em>{highlight}</em><br/>{children}</p>
    </div>
  </article>;
}

export default function App() {
  return <main>
    <Profile/>
    <section id="research">
      <h2>Research</h2>
      <OngoingResearch title="Whole-Body Skills for Humanoid Robots">
        I study how humanoids can learn from human videos to coordinate walking, reaching, and grasping across multiple steps of a task.
      </OngoingResearch>
      <OngoingResearch title="Robot Manipulation Across Tasks">
        I explore how a robot trained in simulation can use the same policy to handle unfamiliar objects, from picking up a tool to fitting parts together.
      </OngoingResearch>
      <Publication
        media={<a href="https://tml.stanford.edu/ditto-x/" aria-label="DITTO-X project website">
          <video muted playsInline autoPlay loop src={dittoDemo}
            aria-label="DITTO-X reverse teleoperation and human takeover"/>
        </a>}
        title="DITTO-X: Forward and Reverse Teleoperation for Dexterous Manipulation and Human Intervention"
        authors={<>Zhanpeng He*, Joaquin Palacios*, Zhangyu Wang, <strong>Chenhao Li</strong>, Katelyn Lee, Matei Ciocarlie, C. Karen Liu, and Jiajun Wu</>}
        venue="Under Review at ICRA 2027"
        workshops="Accepted at Dex-CoRL 2026 Workshop &amp; HumanRLI 2026 Workshop"
        paper="https://arxiv.org/abs/2610.00781"
        website="https://tml.stanford.edu/ditto-x/"
        highlight="How can a person take over while a robot is already holding an object?">
        Before handing over control, DITTO-X guides the operator’s fingers into the robot’s grasp using a powered exoskeleton. The operator can then feel contact at the fingertips and adjust the grip.
      </Publication>
      <Publication
        media={<a href="https://deformx.github.io/" aria-label="DeformX project website">
          <video muted playsInline autoPlay loop src={deformx} aria-label="DeformX dynamic rope swinging"/>
        </a>}
        highlight="How accurately can a simulator predict the motion of a flexible rope?"
        title="DeformX: A Versatile Co-Simulation Framework for Deformable Linear Objects"
        authors={<>Yi Yang*, Xiang Fei*, Lehong Wang*, <strong>Chenhao Li</strong>, Zilin Dai, Henry Kou, Lu Li, and Howie Choset</>}
        venue="IROS 2026 (Oral)" paper="https://arxiv.org/abs/2606.22116"
        website="https://deformx.github.io/" code="https://github.com/DeformX/DeformX">
        We coupled Isaac Sim with a rod simulator to model wires and ropes. I helped evaluate wire segmentation and tested how accurately a UR5e could swing a rope toward three targets after training in simulation.
      </Publication>
      <Publication media={<video muted playsInline autoPlay loop src={demo} aria-label="Human2LocoMan quadruped performing household tasks"/>}
        post="https://x.com/yaru_niu/status/1937179256897011773" highlight="Human demonstrations help a quadruped learn household tasks."
        title="Human2LocoMan: Learning Versatile Quadrupedal Manipulation with Human Pretraining"
        authors={<>Yaru Niu*, Yunzhe Zhang*, Mingyang Yu, Changyi Lin, <strong>Chenhao Li</strong>, Yikai Wang, Yuxiang Yang, Wenhao Yu, Tingnan Zhang, Zhenzhen Li, Jonathan Francis, Bingqing Chen, Jie Tan, and Ding Zhao</>}
        venue="RSS 2025" paper="https://human2bots.github.io/static/pdfs/human2locoman_rss_2025.pdf"
        website="https://human2bots.github.io/" code="https://github.com/chrisyrniu/Human2LocoMan">
        I helped evaluate a quadruped on six real-world tasks. Pretraining on human demonstrations improved the policy’s overall success rate by 38.6% relative to training from scratch.
      </Publication>
      <small>* Equal contribution</small>
    </section>
    <Projects/>
    <footer>Design inspired by <a href="https://linchangyi1.github.io/">Changyi Lin</a> and <a href="https://github.com/jonbarron/jonbarron_website">Jon Barron</a>.</footer>
  </main>;
}
