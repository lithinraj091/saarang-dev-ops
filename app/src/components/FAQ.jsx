import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react"; // arrow icon
import { IoIosArrowForward } from "react-icons/io";

const faqs = [
    {
        question: "What is the SA program / who is a Student Ambassador?",
        answer:
            "The SA (Student Ambassador) program is a leadership and networking initiative where selected students represent the organization, coordinate with peers, and promote events.",
    },
    {
        question: "What are the responsibilities of a Student Ambassador?",
        answer:
            "Student Ambassadors help with outreach, organizing events, building communities, and representing the organization among their peers.",
    },
    {
        question: "What are the benefits of being a Student Ambassador?",
        answer:
            "They gain leadership experience, networking opportunities, certifications, and priority access to events.",
    },
    {
        question: "What are the benefits of being a Student Ambassador?",
        answer:
            "They gain leadership experience, networking opportunities, certifications, and priority access to events.",
    },
    {
        question: "What are the benefits of being a Student Ambassador?",
        answer:
            "They gain leadership experience, networking opportunities, certifications, and priority access to events.",
    },
    {
        question: "What are the benefits of being a Student Ambassador?",
        answer:
            "They gain leadership experience, networking opportunities, certifications, and priority access to events.",
    },
    {
        question: "What are the benefits of being a Student Ambassador?",
        answer:
            "They gain leadership experience, networking opportunities, certifications, and priority access to events.",
    },
    {
        question: "What are the benefits of being a Student Ambassador?",
        answer:
            "They gain leadership experience, networking opportunities, certifications, and priority access to events.",
    },
    {
        question: "What are the benefits of being a Student Ambassador?",
        answer:
            "They gain leadership experience, networking opportunities, certifications, and priority access to events.",
    },
];

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };
    

    return (
        <div className="bg-[rgb(14,10,37)] min-h-screen flex flex-row items-center  justify-around p-6 font-serif gap-5 relative">
            <div className="text-white space-y-4 absolute left-15 top-75">
                <h2 className="text-2xl font-semibold tracking-wide">CONTACT</h2>

                <div>
                    <p className="text-xl font-medium">Core:</p>
                    <p className="text-gray-300">+91 7878676756</p>
                </div>

                <div>
                    <p className="text-xl font-medium">SuperCoord:</p>
                    <p className="text-gray-300">+91 7878676756</p>
                </div>

                <div>
                    <p className="text-xl font-medium">Mail:</p>
                    <p className="text-gray-300">sr@saarang.org</p>
                </div>
            </div>



            <div className="relative w-full h-[95vh]">
                       
             <h2 className="text-3xl font-bold text-center text-white mb-8 position-absolute top-0 ">FAQ</h2> 

             
                <div className=" shadow-2xl overflow-hidden  w-[95%] mx-auto max-w-2xl space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="bg-[#181238] shadow-2xl overflow-hidden w-[50vw] max-w-2xl mx-auto"
                        >
                          <div className="w-full ">

                                
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full  flex justify-between items-center pl-6 pr-10 py-4 text-left text-white font-medium focus:outline-none pb- pt-1  "
                            >
                                <span>{faq.question}</span>
                                <ChevronRight
                                    className={`flex-shrink-0 transform transition-transform min-w-0 duration-300 ${openIndex === index ? "rotate-90" : ""
                                        }`}
                                />
                            </button>


                            {/* Answer */}
                            <AnimatePresence initial={false}>
                                {openIndex === index && (
                                    <motion.div
                                        key='answer'
                                          
                                        initial={{ opacity: 0 , height: 0,y: -10}}
                                        animate={{ opacity: 1,  height: 50 ,    y: 0 }}
                                        exit={{ opacity: 0, height: 0 , y: -10 }}
                                        transition={{ duration: 0.4,ease: "easeInOut" }}
                                        className=" overflow-hidden"
                                    >
                                        <div className="px-6 pb-4 text-gray-300 text-sm w-full text-left">
                                        {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default FAQ;
