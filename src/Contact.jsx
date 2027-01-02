import {motion} from 'framer-motion'

function Contact(){    
    return(<>
    <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
    viewport={{ once: false, amount: 0.2, margin: "-60px 0px 0px 0px"  }} >
    <div className="card" id='contact'>
    <h2 className='card-head'>CONTACT</h2>
    </div>
    </motion.div>
    </>
    )
}

export default Contact
