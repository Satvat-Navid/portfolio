# 🚀 Project Plan: Satvat Navid AI Portfolio

This document outlines the architectural strategy and design goals for the portfolio project.

## 1. Project Overview
A high-end, full-stack portfolio for an AI Engineer. The project prioritizes a "Liquid Glass" aesthetic, high-performance backend (FastAPI), and seamless integration with Stitch-generated frontend components.

---

## 2. Technical Stack
### **Frontend (The "Holographic" UI)**
- **Framework:** React (Next.js) with TypeScript.
- **Styling:** Tailwind CSS (configured with Stitch custom tokens).
- **Animations:** Framer Motion (to achieve the "gliding" and "liquid glass" feel).
- **Architecture:** 
    - **Single Page (Scrollable):** Home, About, Contact.
    - **Separate Pages:** Projects, Blogs.

### **Backend (The "Systems" Engine)**
- **Framework:** FastAPI (Python).
- **Database:** SQLite (for local) / PostgreSQL (for production).
- **Core Services:**
    - **Project API:** Serves data from `projects.json` or DB.
    - **Blog API:** Parses Markdown files from a `content/blogs/` directory.
    - **Contact Handler:** Securely captures inquiries.
    - **Resume Service:** Provides a direct download link for the PDF.

### **Infrastructure**
- **Containerization:** Docker & Docker Compose.
- **Reverse Proxy:** Nginx with Cloudflare Tunnels (as per tech stack in `@aboutme.md`).

---

## 3. Design Specification
### **Visual Language: Liquid Glass**
- **Color Palette:** Deep Indigo/Black backgrounds (`#0A0E18`) with Teal/Cyan holographic accents (`#00F5FF`).
- **Texture:** Glassmorphism (high backdrop-blur, low-opacity borders).
- **Typography:** Relaxed and clean (Space Grotesk for headlines, Inter for body).
- **Motion:** "Gliding" transitions. Sections should fade and slide into view as the user scrolls.

### **Navigation Strategy**
- **Sticky Navbar:** Floating glass nav with "Home", "About", "Projects", "Blogs", "Contact".
- **Dynamic Routing:** 
    - `/` -> Scroll-to-id for Home, About, Contact.
    - `/projects` -> Dedicated project list/detail view.
    - `/blogs` -> Dedicated blog index.

---

## 4. Implementation Roadmap

### **Phase 1: Foundation (Current)**
- [x] Create `GEMINI.md` with project plan.
- [ ] Initialize FastAPI project structure.
- [ ] Define data models for Projects and Blogs.

### **Phase 2: Frontend Integration**
- [ ] Initialize Next.js app.
- [ ] Export HTML/CSS components from Stitch and convert to React components.
- [ ] Implement the "Liquid Glass" global CSS theme.

### **Phase 3: Content & Features**
- [ ] Populate Content: Import `@aboutme.md` into the "About" and "Hero" sections.
- [ ] Implement Resume download functionality.
- [ ] Integrate social logos (LinkedIn, Instagram, YouTube) with direct links.

### **Phase 4: Refinement & DevOps**
- [ ] Add "Gliding" animations with Framer Motion.
- [ ] Dockerize the application.
- [ ] Set up Nginx/Cloudflare deployment.

---

## 5. Development Guidelines
- **Mandate:** Adhere strictly to the "No-Line" rule (use tonal shifts/depth instead of borders).
- **Security:** Use environment variables for all API keys and contact form endpoints.
- **Performance:** Ensure TTFT for the backend is <200ms (matching the high standards in `@aboutme.md`).
