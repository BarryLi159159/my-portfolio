import React from "react";
const endoscopeImg = require("../sections/assets/endoscope.jpg");

const projects = [
  {
    title: "MQP - Autonomous Measurement and Straightening of Endoscopes",
    categories: ["Mechatronics", "Computer Vision"],
    image: endoscopeImg,
    sections: [
      {
        title: "Introduction",
        content: `Endoscopes are widely used medical tools that often develop bends during surgical procedures, which compromise imaging clarity and procedural precision. Traditionally, correcting these bends has been a manual, time-consuming, and subjective process. In collaboration with Henke Sass Wolf of America, our team aimed to develop a semi-automated system to measure and straighten rigid endoscopes more accurately and efficiently. This project addresses a critical need in medical equipment maintenance, potentially improving diagnostic quality and patient safety worldwide.`
      },
      {
        title: "Method",
        content: `Measurement Subsystem:
A camera-based system was developed using OpenCV and Python to detect the contours of the endoscope. A calibration process with checkerboard patterns enabled millimeter-level accuracy. Controlled lighting within a black box minimized visual noise and improved detection precision.

Runout Detection:
We developed an algorithm to calculate runout, defined as the deviation from the ideal straight line during rotation. This algorithm used contour extraction and coordinate deviation tracking to quantify bends.

Straightening Subsystem:
A cold-rolling device was designed, featuring dual lead screws, vertical and horizontal stepper motors (NEMA 17 & 23), and a custom roller assembly. Using calculated positions of maximum deflection, the system applied targeted forces to straighten endoscopes. A TB6600 driver was used to control motor movement via an Arduino Mega.

Integration:
The two subsystems were integrated through shared Python-Arduino communication. The system measured, calculated, applied corrections, and verified the results through a closed-loop process.`,
        images: [
          require("../sections/assets/endoscope_method.png"),
        ]
      },
      {
        title: "Results",
        content: `• Achieved measurement accuracy of 0.5 mm and straightening accuracy of 1.0 mm, meeting sponsor specifications.

• Reduced the endoscope straightening time from several minutes (manual) to under 1 minute (automated).

• Successfully straightened multiple types of endoscopes (1.9 mm – 10 mm diameter) with consistent results across trials.

• Verified runout reduction through before-and-after comparisons using overlaid contour visualization.`,
        images: [
          require("../sections/assets/endoscope_results.png"),
        ]
      },
      {
        title: "Discussion",
        content: `This project demonstrated the feasibility of automating a critical process in medical equipment repair. The modular design allows scalability, and the system can be adapted to a wide range of endoscope sizes. Future work includes integrating LiDAR for redundancy, improving roller force control, and transitioning to industrial-grade enclosures for real-world deployment. This work provides a path to safer and more efficient medical procedures by ensuring consistently straight and functional endoscopic tools.`
      }
    ],
    link: "https://digital.wpi.edu/concern/student_works/kk91fq771?locale=en"
  },
  {
    title: "Self-Driving Tesla Control: Implementing EKF-SLAM in Webots Simulation",
    categories: ["Classic Control"],
    image: require("./assets/tesla_result_trajectory.png"),
    sections: [
      {
        title: "Introduction",
        content: `Autonomous vehicles rely on precise localization to navigate complex environments. However, real-world conditions often include GPS signal loss or sensor noise, especially in urban canyons or tunnels. This project focuses on developing an Extended Kalman Filter Simultaneous Localization and Mapping (EKF-SLAM) algorithm for a self-driving Tesla model in Webots simulation. The goal was to enable the vehicle to estimate its position and orientation using onboard sensor data, without access to global position directly, thereby mimicking real-world conditions and enhancing robustness in autonomous navigation systems.`
      },
      {
        title: "Method",
        content: `SLAM Formulation:
  We defined a full-state model that includes the vehicle's position [X,Y], orientation ψ, and the 2D coordinates of unknown map landmarks. The vehicle's dynamics and the noisy range/bearing observations to landmarks were modeled in discrete-time equations.

  EKF Implementation:
  The EKF algorithm was implemented from scratch in Python (no third-party packages), with hand-derived Jacobian matrices Ft and Ht. The vehicle's control inputs [x˙, y˙, ψ˙] and landmark observations were fused to simultaneously estimate both the vehicle's trajectory and the static map features.

  Simulation Platform:
  Webots was used to simulate a Tesla vehicle on a buggy track with realistic physics. The EKF-SLAM module was integrated with the controller pipeline to run in real time. The performance was evaluated based on trajectory completion, deviation from reference path, and runtime.`
      },
      {
        title: "Results",
        content: `Performance Metrics:
  - Time to complete track: 81.2 seconds
  - Average deviation: 0.75 m
  - Maximum deviation: 5.05 m

  The EKF-SLAM implementation provided accurate localization without any GPS input. The estimated vehicle path closely tracked the true trajectory, demonstrating robustness and real-time performance.

  Successfully completed the track within strict constraints (average deviation < 5m, max < 10m).`,
        images: [
          require("../sections/assets/tesla_result_trajectory.png"),
        ]
      },
      {
        title: "Discussion",
        content: `This project validated the effectiveness of EKF-SLAM in uncertain sensing environments and simulated real-world limitations in autonomous driving. The results showed that accurate localization is achievable through sensor fusion alone. Future work may involve scaling the SLAM to 3D, or testing under dynamically changing maps.`
      }
    ],
    link: "https://github.com/BarryLi159159/control"
  }


];

export default function Projects() {
  return <section id="projects">
    <h2>Projects</h2>
    {projects.map(project => <div className="project" key={project.title}>
      <div className="media">
        {project.video ? <video muted playsInline autoPlay loop src={project.video} aria-label={project.title}/> :
          <img loading="lazy" src={project.image} alt={project.title}/>}
      </div>
      <div>
      <h3>{project.title}</h3>
      <p>Techniques: {project.categories.join(", ")}</p>
      <details>
      <summary>Project details</summary>
      <article>
        {project.video && <video controls playsInline preload="none" src={project.video}/>}
        {project.sections.map(part => <div key={part.title}>
          <h3>{part.title}</h3><p>{part.content}</p>
          {part.images?.map(image => <img key={image} loading="lazy" src={image} alt={project.title+" — "+part.title}/>)}
        </div>)}
        <a href={project.link}>View project ↗</a>
      </article>
    </details>
      </div>
    </div>)}
  </section>;
}
