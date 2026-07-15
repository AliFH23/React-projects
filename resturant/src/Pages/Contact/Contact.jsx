import { Typography , Box} from "@mui/material"
import Navbar from "../../Components/Navbar/Navbar";
import ContactHeader from "./ContactHeader.jsx";
import ContactForm from "./ContactForm.jsx";

export default function Contact() {
    return (
        <>
        <Navbar/>
        <ContactHeader/>
        <ContactForm/>
        </>
    );
}