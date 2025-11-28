import React from "react";
import windowWrapper from "#hoc/windowWrapper";
import WindowControls from "#components/windowControls";
import { socials } from "#constants/page";

const Contact = () => {
  return (
    <>
      <div className="window-header">
        <WindowControls target="contact" />
        <h2>Contact Me</h2>
      </div>

      <div className="p-4 space-y-5">
        <img
          src="/images/adrian.jpg"
          alt="Adrain"
          className="w-20 rounded-full"
        />

        <h3>Let's Connect!</h3>
        <p>Got an idea ? Let's talk</p>

        <ul>
           {socials.map(({id,bg,link,icon,text})=>(
            <li key={id} style={{backgroundColor:bg}}>
                <a href={link}>
                    <img src={icon} alt={text} className="size-5"/>
                    <p>{text}</p>
                </a>

            </li>
           ))}
        </ul>
      </div>
    </>
  );
};
const ContactWindow = windowWrapper(Contact, "contact");
export default ContactWindow;
