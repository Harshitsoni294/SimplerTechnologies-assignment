# Frontend Internship Assignment

This project was built as part of the **internship assignment**.  
It includes the required tasks (**Sign-Up Page, Navigation Bar, UserCard Component**) along with additional features like **Supabase authentication** and **Formspree contact form integration**.

---

## 📌 Assignment Tasks
1. **Sign-Up Page**
   - Fields: Full Name, Email, Password  
   - Basic validation and styled neatly  

2. **Navigation Bar**
   - Responsive design  
   - Links: Home, About, Contact  
   - Works on desktop and mobile  

3. **UserCard Component**
   - Accepts `name` and `email` as props  
   - Displays user info in a card layout  

---

## ✅ My Implementation
- Completed all assignment tasks successfully  
- Added **Supabase email verification + authentication**  
- Added **Formspree-powered contact form**  

---

## 🔐 Supabase (Verification & Authentication)
1. Create a free project on [Supabase](https://supabase.com)  
2. Copy your **Project URL** and **Anon Key**  
3. Add them to a `.env` file:

   ```env
   VITE_SUPABASE_URL=your-project-url
   VITE_SUPABASE_ANON_KEY=your-anon-key
4. Flow:
   - User registers using sign-up form  
   - Supabase sends an **email verification link**  
   - Once verified, the user can log in securely  

---

## 📩 Formspree (Contact Form Integration)
1. Go to [Formspree](https://formspree.io)  
2. Create a new form and copy the endpoint  
3. Add it to your form:

   ```html
   <form action="https://formspree.io/f/your-endpoint" method="POST">
     <input type="email" name="email" required />
     <textarea name="message"></textarea>
     <button type="submit">Send</button>
   </form>
4. Messages will be sent directly to your email  

---

## 🎯 Conclusion
This assignment demonstrates all required tasks (**Sign-Up Page, Navbar, UserCard**) along with extra features like **Supabase authentication** and **Formspree integration**.  
It is a complete and functional frontend project, ready for review.
