import {motion} from 'framer-motion'
import projectPh from './assets/projectPh.png';
import neonLine from './assets/neonLine.png';
import portfolio from './assets/portfolio.png';
import routeguard from './assets/routeguard.png';
import { FaReact } from "react-icons/fa";
import { FaHtml5 } from "react-icons/fa";
import { FaCss3 } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { HiUserGroup } from "react-icons/hi";
import { BiLogoSpringBoot } from "react-icons/bi";
import { SiPostgresql } from "react-icons/si";



function Projects(){
    return(
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.2, margin: "-60px 0px 0px 0px" }} >
            
            <div id='projects' className="card !flex-col !gap-2">
                <h2 className='card-head'>PROJECTS</h2>
                <p className='card-para mb-6'>A showcase of my work, from academic projects to personal builds.</p>

                <a href="https://github.com/RouteGuard-Org/routeguard-app" target='_blank'>
                <div className='project-tab !flex-none'>
                    <div className='project-row'>
                        <img className="project-img shrink-0" src={routeguard} alt="RouteGuard Application" />
                        <div className='flex-1 min-w-0'>
                        <h3 className='project-title'>RouteGuard.lk</h3>
                        <p className='project-summary'>Agile Team Project developed with a group of 5 members.</p>
                        <ul>
                            <li><FaReact className='text-[clamp(8px,2vw,12px)] text-[Aqua]'/> React Native</li>
                            <li><BiLogoSpringBoot className='text-[clamp(8px,2vw,12px)] text-[Aqua]'/> Spring Boot 4</li>
                            <li><SiPostgresql className='text-[clamp(8px,2vw,12px)] text-[Aqua]'/> PostgreSQL</li>
                        </ul>
                        </div>

                        <img src={neonLine} alt="Description Line" className='h-[120px] shrink-0 object-cover w-[12px] seperator' />

                        <div className='w-[260px] shrink-0'>
                        <div className='flex flex-row items-center gap-2'>
                            <HiUserGroup className='text-[clamp(12px,2vw,18px)] text-[Aqua]' />
                            <h3 className='contrib-title !mt-0'>Contribution</h3>
                        </div>
                        <p className='contrib-desc'>
                            Acted as the team leader and contributed to the development of the mobile frontend, backend and database creation.
                        </p>
                        </div>
                    </div>
                </div>
                </a>
                


                <div className='project-tab !flex-none'>
                    
                    <div className='project-row'>
                        <img className="project-img shrink-0" src={projectPh} alt="EventPass Application" />
                        <div className='flex-1 min-w-0'>
                        <h3 className='project-title'>EventPass Application</h3>
                        <p className='project-summary'>A full-stack application developed with a functioning backend and mobile frontend.</p>
                        <ul>
                            <li><FaReact className='text-[clamp(8px,2vw,12px)] text-[Aqua]'/> React Native</li>
                            <li><BiLogoSpringBoot className='text-[clamp(8px,2vw,12px)] text-[Aqua]'/> Spring Boot 4</li>
                        </ul>
                        </div>

                        <img src={neonLine} alt="Description Line" className='h-[140px] shrink-0 object-cover w-[12px] seperator' />

                        <div className='w-[260px] shrink-0'>
                        <div className='flex flex-row items-center gap-2'>
                            <HiUserGroup className='text-[clamp(12px,2vw,18px)] text-[Aqua]' />
                            <h3 className='contrib-title !mt-0'>Contribution</h3>
                        </div>
                        <p className='contrib-desc'>
                            Developed the entire full-stack event ticketing app, featuring polymorphic tickets, early-bird pricing, upgrades, and automated tests.
                        </p>
                        </div>
                    </div>
                </div>

                <a href="https://github.com/ranketh007/my-portfolio" target='_blank'>
                <div className='project-tab !flex-none'>
                    <div className='project-row'>
                        <img className="project-img shrink-0" src={portfolio} alt="Portfolio Snapshot" />
                        <div className='flex-1 min-w-0'>
                        <h3 className='project-title'>Personal Portfolio</h3>
                        <p className='project-summary'>A showcase of my work, from academic projects to personal builds.</p>
                        <ul>
                            <li><FaReact className='text-[clamp(8px,2vw,12px)] text-[Aqua]'/> React.js</li>
                            <li><FaHtml5 className='text-[clamp(8px,2vw,12px)] text-[Aqua]'/> HTML 5</li>
                            <li><FaCss3 className='text-[clamp(8px,2vw,12px)] text-[Aqua]'/> CSS</li>
                            <li><RiTailwindCssFill className='text-[clamp(8px,2vw,12px)] text-[Aqua]'/> TailWind CSS</li>
                        </ul>
                        </div>

                        <img src={neonLine} alt="Description Line" className='h-[120px] shrink-0 object-cover w-[12px] seperator' />

                        <div className='w-[260px] shrink-0'>
                        <div className='flex flex-row items-center gap-2'>
                            <HiUserGroup className='text-[clamp(12px,2vw,18px)] text-[Aqua]' />
                            <h3 className='contrib-title !mt-0'>Contribution</h3>
                        </div>
                        <p className='contrib-desc'>
                            Created all the sections of the portfolio, covering information from inquiring contacts to skills, education and tech-stack.
                        </p>
                        </div>
                    </div>
                </div>
                </a>

            </div>  

        </motion.div>
        );

}

export default Projects