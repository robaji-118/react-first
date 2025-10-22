import { Navbar } from "../components/Navbar"
import { HeroSection } from "../components/HeroSection"
import { StarBackground } from "../components/StarBackground"
import { ThemeToggle } from "../components/ThemeToggle"
import { AboutMe } from "../components/AboutMe"
import { SkillsSection } from "../components/SkillsSection"
import { ProjectsSection } from "../components/ProjectSection"
import { Footer } from "../components/Footer"
// import { ContactSection } from "../components/ContactSection"

export const Home = () =>{
    return (

        <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
            
            {/* tombol */}
            <ThemeToggle/>


            {/* background */}
            <StarBackground/>


            {/* Navbar */}
            <Navbar/>

            {/* main Content */}
            <main>
                <HeroSection/>
                <AboutMe/>
                <SkillsSection/>
                <ProjectsSection/> 
                {/* <ContactSection/>            */}
            </main>

            <Footer/>



        </div>
    ) 
}