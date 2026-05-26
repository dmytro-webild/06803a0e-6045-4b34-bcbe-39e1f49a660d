"use client";

import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import TextAbout from '@/components/sections/about/TextAbout';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import ContactText from '@/components/sections/contact/ContactText';
import FooterCard from '@/components/sections/footer/FooterCard';
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import {
  Sparkles,
  Lightbulb,
  Award,
  GraduationCap,
  Target,
  MessageCircle,
  Globe,
  CheckCircle,
  DollarSign,
  Users,
  Instagram,
  Facebook,
  X,
  Film,
  Github
} from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="bounce-effect"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
      contentWidth="mediumLarge"
      sizing="medium"
      background="circleGradient"
      cardStyle="gradient-bordered"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="solid"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="Student Life AI"
          logoSrc="http://img.b2bpic.net/free-vector/flat-design-stationery-store-logo-template_23-2149845356.jpg"
          logoAlt="student ai logo minimal"
          navItems={[
            { name: "Home", id: "#hero" },
            { name: "Features", id: "#features" },
            { name: "Progress", id: "#metrics" },
            { name: "Pricing", id: "#pricing" },
            { name: "FAQ", id: "#faq" }
          ]}
          button={{
            text: "Get Started",            href: "#contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroOverlayTestimonial
          title="Study Smarter. Stress Less."
          description="Unlock your full academic potential with Student Life AI. Your personal AI-powered study assistant, organizer, and productivity booster designed for success."
          testimonials={[
            {
              name: "Sarah Johnson",              handle: "@sarah_studies",              testimonial: "Student Life AI transformed my study habits! The AI Tutor explains complex concepts so clearly, and the Quiz Generator is a lifesaver for exam prep. Highly recommend!",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiley-travelling-woman_23-2148218441.jpg",              imageAlt: "female university student headshot"
            },
            {
              name: "Michael Chen",              handle: "@mike_learns",              testimonial: "This app is exactly what I needed. Keeping track of assignments and exams is effortless, and the study streak keeps me motivated. My grades have already improved!",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/image-adult-black-man-holding-notebooks-smiling-studying-courses-standing-pink-backgr_1258-165600.jpg",              imageAlt: "male university student portrait serious"
            },
            {
              name: "Emily Rodriguez",              handle: "@emily_uni",              testimonial: "The AI explanations are concise and easy to understand. Plus, being able to paste my notes and get a quiz generated automatically saves me hours. Truly a game-changer!",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/woman-taking-coffee_329181-11917.jpg",              imageAlt: "female student glasses smiling portrait"
            },
            {
              name: "David Kim",              handle: "@dave_student",              testimonial: "As a busy engineering student, Student Life AI is my secret weapon. The study planner helps me prioritize, and the exam countdown keeps me on track. Fantastic product!",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/high-angle-girl-concentrated-study_23-2148448041.jpg",              imageAlt: "male student beard friendly portrait"
            },
            {
              name: "Nqobile Dlamini",              handle: "@nqobi_sa",              testimonial: "This app is tailored for South African students! The course and module search is incredibly useful. It's like having a personal tutor and organizer in one. Brilliant!",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-afro-teenage-male-student-holding-books-takeaway-coffee-cup-standing-front-college_23-2148093581.jpg",              imageAlt: "female student natural hair smiling"
            }
          ]}
          testimonialRotationInterval={5000}
          tag="Achieve Your Best Grades"
          tagIcon={Sparkles}
          tagAnimation="reveal-blur"
          buttons={[
            { text: "Get Started", href: "#contact" },
            { text: "Try Free", href: "#contact" }
          ]}
          buttonAnimation="bounce-effect"
          avatars={[
            { src: "http://img.b2bpic.net/free-photo/portrait-beautiful-redhead-lady_23-2148339146.jpg", alt: "female university student headshot" },
            { src: "http://img.b2bpic.net/free-photo/close-up-pensive-student-with-open-book_1098-2246.jpg", alt: "male university student portrait serious" },
            { src: "http://img.b2bpic.net/free-photo/young-woman-sitting-cafe-against-brick-wall_176532-12456.jpg", alt: "female student glasses smiling portrait" },
            { src: "http://img.b2bpic.net/free-photo/laughing-student-posing-with-book_23-2147656247.jpg", alt: "male student beard friendly portrait" },
            { src: "http://img.b2bpic.net/free-photo/front-view-happy-traveler-woman-casual-clothes-wearing-backpack-standing-pink-wall_179666-33976.jpg", alt: "female student natural hair smiling" }
          ]}
          avatarText="Join thousands of successful students"
          imageSrc="http://img.b2bpic.net/free-photo/student-holding-textbooks-texting-mates-phone-close-up-studio-background_482257-97642.jpg"
          imageAlt="ai student dashboard dark mode"
          showDimOverlay={true}
          showBlur={true}
          textPosition="bottom"
          useInvertedBackground={false}
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          title="Your AI Companion for Academic Excellence"
          description="Student Life AI is meticulously crafted to empower students across South Africa. From personalized study plans and AI-powered tutoring to assignment tracking and exam preparation, our platform provides everything you need to navigate university life with confidence and achieve outstanding results. Streamline your studies, organize your tasks, and boost your productivity with intelligent tools at your fingertips."
          buttons={[
            { text: "Learn More", href: "#features" }
          ]}
          useInvertedBackground={true}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTwentyOne
          title="Unlock Your Full Academic Potential"
          description="Discover powerful AI features designed to transform your study habits and boost your productivity."
          tag="Core Features"
          tagIcon={Lightbulb}
          tagAnimation="reveal-blur"
          accordionItems={[
            {
              id: "ai-tutor",              title: "AI Tutor: Personalized Learning",              content: "Get instant, easy-to-understand explanations for any topic, tailored to your course and module context. Our AI adapts to your learning style, providing concise, educational, and student-friendly responses. With conversation history and suggested prompts, learning becomes interactive and efficient."
            },
            {
              id: "quiz-generator",              title: "Quiz Generator: Master Your Material",              content: "Transform your notes into quizzes in seconds. Paste text or upload documents to generate multiple-choice, flashcard, or true/false quizzes. Track your scores, review quiz history, and retry incorrect answers to solidify your understanding and ace your exams."
            },
            {
              id: "study-planner",              title: "Study Planner: Stay Organized & Productive",              content: "Take control of your academic schedule with a weekly timetable, assignment tracker, and exam reminders. Utilize the calendar view and study session timer to manage your time effectively, add tasks, mark them complete, and prioritize effortlessly."
            },
            {
              id: "notes-section",              title: "Notes Section: Centralized Knowledge Hub",              content: "Create, organize, and search your notes by subject. Save AI-generated summaries directly into your notes, ensuring all your study materials are accessible and intelligently organized for quick retrieval and review."
            }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/group-adult-students-using-vr-headsets-computer-class_74855-1934.jpg"
          imageAlt="student ai chat interface"
          mediaAnimation="reveal-blur"
          mediaPosition="right"
          useInvertedBackground={false}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardThree
          title="Track Your Progress, Celebrate Your Success"
          description="Stay motivated and see your academic growth with personalized metrics and insights."
          tag="Your Achievements"
          tagIcon={Award}
          tagAnimation="reveal-blur"
          metrics={[
            { id: "1", icon: GraduationCap, title: "Study Streak", value: "245 Days" },
            { id: "2", icon: Target, title: "Assignments Completed", value: "180+" },
            { id: "3", icon: Lightbulb, title: "AI Questions Answered", value: "1,500+" },
            { id: "4", icon: MessageCircle, title: "Quizzes Generated", value: "250+" }
          ]}
          animationType="depth-3d"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted by Students Across Leading Universities"
          description="Join a growing community of successful students leveraging AI to excel in their studies, from institutions across South Africa."
          tag="Academic Endorsements"
          tagIcon={Globe}
          tagAnimation="reveal-blur"
          names={[
            "University of Cape Town (UCT)",            "University of the Witwatersrand (Wits)",            "Stellenbosch University",            "University of Pretoria (UP)",            "Rhodes University",            "University of KwaZulu-Natal (UKZN)",            "University of Johannesburg (UJ)"
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="What Students Are Saying"
          description="Hear from students who transformed their academic journey and boosted their confidence with Student Life AI."
          tag="Student Success Stories"
          tagIcon={CheckCircle}
          tagAnimation="reveal-blur"
          testimonials={[
            { id: "1", name: "Sarah Johnson", role: "BCom Student", company: "UCT", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-woman-street_641386-1075.jpg", imageAlt: "female university student headshot" },
            { id: "2", name: "Michael Chen", role: "BSc Engineering", company: "Wits", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/african-man-posed-street-city-wear-blue-shirt-black-pants_627829-2976.jpg", imageAlt: "male university student portrait serious" },
            { id: "3", name: "Emily Rodriguez", role: "BA Psychology", company: "Stellenbosch University", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/diligent-stylish-student-reading-book_23-2147666492.jpg", imageAlt: "female student glasses smiling portrait" },
            { id: "4", name: "David Kim", role: "IT Student", company: "UP", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/vertical-shot-thoughtful-curly-female-student-holds-digital-tablet-notebook-goes-university-wears-knitted-yellow-sweater-skirt-focused-away-stands-outdoors-against-urban-background_273609-60487.jpg", imageAlt: "male student beard friendly portrait" },
            { id: "5", name: "Nqobile Dlamini", role: "LLB Student", company: "UKZN", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/positive-redhead-female-with-backpack-posing-summer-park_613910-1340.jpg", imageAlt: "female student natural hair smiling" }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="depth-3d"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardOne
          title="Flexible Plans for Every Student"
          description="Choose the plan that fits your academic needs and unlock advanced AI capabilities to excel."
          tag="Transparent Pricing"
          tagIcon={DollarSign}
          tagAnimation="reveal-blur"
          plans={[
            {
              id: "free",              badge: "Starter",              badgeIcon: Sparkles,
              price: "Free",              subtitle: "Perfect for trying out the basics",              features: ["Limited AI messages", "Limited Quiz Generation", "Basic Study Planner", "Notes Section Access"]
            },
            {
              id: "pro",              badge: "Most Popular",              badgeIcon: Award,
              price: "R79/month",              subtitle: "Unlock full potential with AI power",              features: ["Unlimited AI Access", "Unlimited Quiz Generation", "Priority AI Responses", "Advanced Study Planner", "Enhanced Notes Features"]
            },
            {
              id: "premium",              badge: "Pro Boost",              badgeIcon: Users,
              price: "R149/month",              subtitle: "For the ultimate academic advantage",              features: ["All Pro features included", "Advanced Analytics & Insights", "Smart Study Plan Generation", "PDF Upload Support (Future)", "Priority Support"]
            }
          ]}
          animationType="depth-3d"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Your Questions, Answered"
          sideDescription="Find quick answers to the most common questions about Student Life AI and how it can help you."
          faqs={[
            {
              id: "1",              title: "What is Student Life AI?",              content: "Student Life AI is an AI-powered web application designed to help students study smarter, organize assignments, prepare for exams, and improve overall academic productivity. It features an AI tutor, quiz generator, study planner, and notes section."
            },
            {
              id: "2",              title: "Is Student Life AI suitable for South African university courses?",              content: "Yes, our AI Tutor includes a 'Course & Module System' specifically designed to adapt to real South African university courses and modules, allowing for context-aware explanations and study assistance."
            },
            {
              id: "3",              title: "How does the Quiz Generator work?",              content: "You can paste your notes or upload text, and the Quiz Generator will automatically create quizzes (multiple choice, flashcards, true/false) based on your content. It also tracks your score and quiz history."
            },
            {
              id: "4",              title: "What payment methods are supported for subscriptions?",              content: "Student Life AI integrates payment support compatible with both Stripe and PayFast, offering flexible and secure options for our users."
            },
            {
              id: "5",              title: "Can I use Student Life AI on my mobile device?",              content: "Absolutely! Student Life AI is built with a mobile-first responsive design, optimized for Android, iPhone, and tablets, ensuring a seamless experience across all your devices."
            }
          ]}
          faqsAnimation="reveal-blur"
          textPosition="left"
          useInvertedBackground={true}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to achieve academic excellence? Join Student Life AI today and start studying smarter, not harder. Our team is here to support your success."
          animationType="reveal-blur"
          buttons={[
            { text: "Get Started Free", href: "#" }
          ]}
          background={{ variant: "animated-grid" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoSrc="http://img.b2bpic.net/free-vector/flat-design-stationery-store-logo-template_23-2149845356.jpg"
          logoAlt="student ai logo minimal"
          logoText="Student Life AI"
          copyrightText="© 2024 Student Life AI. All rights reserved."
          socialLinks={[
            { icon: Instagram, href: "https://instagram.com", ariaLabel: "Instagram" },
            { icon: Facebook, href: "https://facebook.com", ariaLabel: "Facebook" },
            { icon: X, href: "https://x.com", ariaLabel: "Twitter" },
            { icon: Film, href: "https://youtube.com", ariaLabel: "YouTube" },
            { icon: Github, href: "https://github.com", ariaLabel: "GitHub" }
          ]}
          useInvertedBackground={true}
        />
      </div>
    </ThemeProvider>
  );
}
