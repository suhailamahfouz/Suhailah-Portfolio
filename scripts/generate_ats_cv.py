"""Build Suhaila ElGohry's ATS-friendly CV PDF.

Run from the site folder with PYTHONPATH pointing to the local .pdf-tools folder.
"""

from html import escape
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.pagesizes import LETTER
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import BaseDocTemplate, Frame, PageBreak, PageTemplate, Paragraph, Spacer


SITE_ROOT = Path(__file__).resolve().parents[1]
OUTPUT = SITE_ROOT / "assets" / "cv" / "Suhaila_ElGohry_CV.pdf"

PINK = colors.HexColor("#C2185B")
INK = colors.HexColor("#21131E")
MUTED = colors.HexColor("#66525F")
LIGHT = colors.HexColor("#FAEDF3")


def p(text, style):
    return Paragraph(text, style)


def clean(text):
    return escape(text).replace("\n", "<br/>")


def footer(canvas, doc):
    canvas.saveState()
    canvas.setStrokeColor(colors.HexColor("#F2C6D9"))
    canvas.setLineWidth(0.4)
    canvas.line(doc.leftMargin, 0.52 * inch, LETTER[0] - doc.rightMargin, 0.52 * inch)
    canvas.setFillColor(MUTED)
    canvas.setFont("Helvetica", 7.5)
    canvas.drawString(doc.leftMargin, 0.34 * inch, "Suhaila ElGohry | Full-Stack Developer")
    canvas.drawRightString(LETTER[0] - doc.rightMargin, 0.34 * inch, f"Page {doc.page}")
    canvas.restoreState()


def add_section(story, label, styles):
    story.append(Spacer(1, 4))
    story.append(p(label.upper(), styles["section"]))
    story.append(Spacer(1, 2))


def add_bullet(story, text, styles):
    story.append(p(f"<b>-</b> {clean(text)}", styles["bullet"]))


def add_project(story, title, stack, details, styles, link=None):
    source = f"<b>{escape(title)}</b> <font color='#66525F'>| {escape(stack)}</font>"
    if link:
        source += f" <font color='#C2185B'>| {escape(link)}</font>"
    story.append(p(source, styles["project"]))
    for detail in details:
        add_bullet(story, detail, styles)
    story.append(Spacer(1, 2))


def build():
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    doc = BaseDocTemplate(
        str(OUTPUT),
        pagesize=LETTER,
        rightMargin=0.64 * inch,
        leftMargin=0.64 * inch,
        topMargin=0.52 * inch,
        bottomMargin=0.70 * inch,
        title="Suhaila ElGohry - ATS-Friendly CV",
        author="Suhaila ElGohry",
    )
    frame = Frame(doc.leftMargin, doc.bottomMargin, doc.width, doc.height, id="main")
    doc.addPageTemplates([PageTemplate(id="CV", frames=[frame], onPage=footer)])

    base = getSampleStyleSheet()
    styles = {
        "name": ParagraphStyle(
            "Name", parent=base["Normal"], fontName="Helvetica-Bold", fontSize=22,
            leading=24, textColor=INK, alignment=TA_CENTER, spaceAfter=2,
        ),
        "headline": ParagraphStyle(
            "Headline", parent=base["Normal"], fontName="Helvetica-Bold", fontSize=9.6,
            leading=11.5, textColor=PINK, alignment=TA_CENTER, spaceAfter=2,
        ),
        "contact": ParagraphStyle(
            "Contact", parent=base["Normal"], fontName="Helvetica", fontSize=8.3,
            leading=10, textColor=MUTED, alignment=TA_CENTER, spaceAfter=7,
        ),
        "section": ParagraphStyle(
            "Section", parent=base["Normal"], fontName="Helvetica-Bold", fontSize=9.7,
            leading=11.5, textColor=PINK, alignment=TA_LEFT, spaceBefore=3, spaceAfter=1,
        ),
        "body": ParagraphStyle(
            "Body", parent=base["Normal"], fontName="Helvetica", fontSize=8.7,
            leading=11.2, textColor=INK, alignment=TA_LEFT, spaceAfter=2,
        ),
        "bullet": ParagraphStyle(
            "Bullet", parent=base["Normal"], fontName="Helvetica", fontSize=8.45,
            leading=10.8, textColor=INK, leftIndent=10, firstLineIndent=-6, spaceAfter=1.2,
        ),
        "project": ParagraphStyle(
            "Project", parent=base["Normal"], fontName="Helvetica", fontSize=8.7,
            leading=11, textColor=INK, spaceBefore=1.5, spaceAfter=1.1,
        ),
        "label": ParagraphStyle(
            "Label", parent=base["Normal"], fontName="Helvetica-Bold", fontSize=8.7,
            leading=11, textColor=INK, spaceAfter=1,
        ),
    }

    story = [
        p("Suhaila ElGohry", styles["name"]),
        p("EMERGING FULL-STACK DEVELOPER | CYBERSECURITY-FOCUSED CS & AI STUDENT", styles["headline"]),
        p(
            "Sadat City, Menoufia, Egypt | sohaailamahfouz@gmail.com | "
            "linkedin.com/in/suhaila-elgohry | github.com/suhailamahfouz | "
            "suhailamahfouz.github.io/Portfolio/",
            styles["contact"],
        ),
    ]

    add_section(story, "Professional Summary", styles)
    story.append(p(
        "Third-year Computer Science and Artificial Intelligence student specializing in Cybersecurity and an emerging full-stack developer. "
        "Hands-on experience building responsive web applications with Angular, TypeScript, Node.js, Express.js, MongoDB, PostgreSQL, and REST APIs. "
        "Interested in secure software development, web application security, SaaS-oriented products, and practical business workflows.",
        styles["body"],
    ))

    add_section(story, "Technical Skills", styles)
    story.append(p("<b>Full Stack:</b> Angular, Next.js, JavaScript, TypeScript, Node.js, Express.js, RESTful APIs, API Integration, CRUD, Client-Server Architecture", styles["body"]))
    story.append(p("<b>Frontend:</b> HTML5, CSS3, Responsive Web Design, Mobile-First Design, Single Page Applications, UI Implementation", styles["body"]))
    story.append(p("<b>Data:</b> MongoDB, MongoDB Atlas, PostgreSQL, Prisma ORM, Mongoose ODM, Microsoft SQL Server, SQL, Database Modeling", styles["body"]))
    story.append(p("<b>Security:</b> Authentication, Authorization, RBAC, JWT Concepts, Secure Coding Principles, Web Application Security, Network Security Fundamentals", styles["body"]))
    story.append(p("<b>Tools:</b> Git, GitHub, npm, Render, InfinityFree, Cisco Packet Tracer, Wireshark, VS Code, Linux, Windows", styles["body"]))

    add_section(story, "Project-Based Experience", styles)
    story.append(p("<b>Independent Full-Stack Developer (Project Portfolio)</b> | 2025 - Present", styles["label"]))
    add_bullet(story, "Design and develop full-stack web applications for e-commerce, business-management, scheduling, educational, and finance-tracking workflows.", styles)
    add_bullet(story, "Build responsive interfaces, REST APIs, authentication and authorization flows, database integrations, dashboards, and deployment configurations.", styles)
    add_bullet(story, "Apply requirements analysis, database design, debugging, and secure-development principles across independent and academic project work.", styles)
    story.append(p("<b>Project Team Leader - Smart Glass (Academic Project)</b> | 2025", styles["label"]))
    add_bullet(story, "Led a student team building an assistive-technology project for visually impaired users; coordinated planning, task allocation, technical integration, and presentation.", styles)
    add_bullet(story, "Integrated Python-based computer-vision components including YOLOv8, MediaPipe, EasyOCR, and voice-assistance workflows within project scope.", styles)

    add_section(story, "Selected Projects", styles)
    add_project(story, "RABAH Store", "Angular, TypeScript, Node.js, Express.js, MongoDB Atlas", [
        "Built a deployed Arabic e-commerce platform with product/category management, variants, atomic stock reservation, cancellation workflows, authentication, authorization, REST APIs, and an admin dashboard.",
    ], styles, "rabah-store.onrender.com")
    add_project(story, "Team El-Tanazoly", "Full Stack, MongoDB Atlas", [
        "Built a telecom renewal-management platform with customer/request management, payment-transfer review, receipt handling, notifications, administrative dashboard, and deployed front-end/back-end components.",
    ], styles, "team-el-tanazoly.onrender.com")
    add_project(story, "Taxi Daily", "JavaScript, Node.js, Express.js, MongoDB Atlas", [
        "Built a mobile-first system for tracking driver income, expenses, vehicle-rental costs, and net profit, with separate front-end and API architecture and Render deployment.",
    ], styles)
    add_project(story, "Drive Up - Driving Lesson Management System", "Next.js, Node.js, Express.js, PostgreSQL, Prisma | In development", [
        "Developing customer/instructor management, scheduling, training packages, waiting lists, RBAC, WhatsApp workflows, and requirements-driven business processes for a SaaS-oriented system.",
    ], styles)
    add_project(story, "Lecture Timetable Scheduler", "C++, Python, Flask", [
        "Co-developed a constraint-based academic timetable scheduler; received Best Team, Best Idea, and Best Presentation awards.",
    ], styles)

    story.append(PageBreak())

    add_section(story, "Additional Projects", styles)
    add_project(story, "Smart Glass", "Python, YOLOv8, MediaPipe, EasyOCR, Computer Vision | Academic Project", [
        "Led an assistive-technology project exploring object detection, Arabic/English OCR, scene description, color recognition, facial-recognition concepts, and voice-assistance workflows.",
    ], styles)
    add_project(story, "LCMS - Learning Content Management System", "Angular, Node.js, Express.js, MongoDB", [
        "Educational platform scope includes student, teacher, and parent accounts; authentication, authorization, RBAC, database modeling, and RESTful API integration.",
    ], styles)
    add_project(story, "Mood Tracker", "Python, FastAPI, Microsoft SQL Server", [
        "Built backend and database workflows for registration/authentication, mood tracking, personal journaling, statistical analysis, and recommendations.",
    ], styles)
    add_project(story, "Merto E-Commerce Website", "HTML5, CSS3, Bootstrap 5, JavaScript | NTI Final Training Project", [
        "Built and presented a responsive e-commerce website with product filtering, pagination, product-detail pages, and responsive UI patterns.",
    ], styles)
    add_project(story, "Cisco Network Infrastructure", "Cisco Packet Tracer | Academic Networking Project", [
        "Configured and troubleshot a multi-router and multi-switch topology using IP addressing, routing, switching, subnetting, and secure remote-access concepts.",
    ], styles)
    add_project(story, "Behind the Connection", "Cybersecurity and Networking Academic Project | In progress", [
        "Exploring Evil Twin, DNS poisoning, ARP spoofing, man-in-the-middle concepts, Wireshark traffic analysis, and countermeasures in controlled, authorized lab demonstrations.",
    ], styles)

    add_section(story, "Education", styles)
    story.append(p("<b>Bachelor of Science in Computer Science - Cybersecurity Specialization</b> | Sep 2024 - Jun 2028 (Expected)", styles["label"]))
    story.append(p("Al Ryada University for Science and Technology | Faculty of Computers and Artificial Intelligence | Sadat City, Egypt", styles["body"]))

    add_section(story, "Training", styles)
    story.append(p("<b>MEAN Stack Development Training - National Telecommunication Institute (NTI)</b> | 2026", styles["label"]))
    story.append(p("Completed according to candidate-provided information. Program title, dates, hours, and credential details to be added from the official certificate.", styles["body"]))
    story.append(p("<b>Front-End Web Development Summer Program - National Telecommunication Institute (NTI)</b> | Jul 2025 - Aug 2025", styles["label"]))
    story.append(p("One-month program in HTML5, CSS3, Bootstrap 5, and JavaScript; Merto completed as final training project.", styles["body"]))

    add_section(story, "Honors and Languages", styles)
    story.append(p("<b>Honors:</b> Lecture Timetable Scheduler - Best Team Award, Best Idea Award, Best Presentation Award", styles["body"]))
    story.append(p("<b>Languages:</b> English (Fluent)", styles["body"]))

    doc.build(story)
    print(OUTPUT)


if __name__ == "__main__":
    build()
