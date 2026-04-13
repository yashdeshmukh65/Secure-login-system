# Secure Login System with Brute Force Attack Simulation
**Beginner Level Cybersecurity Project Documentation**

---

## 🔹 1. Project Overview

**What is a login system?**
A login system is a security mechanism used to control access to a computer system, application, or website. It typically requires a user to prove their identity by providing a set of credentials, most commonly a username and a password.

**What is a brute force attack?**
A brute force attack is a trial-and-error method used by hackers to guess login info, encryption keys, or find hidden web pages. In the context of a login system, an automated script tries different passwords from a list (or tries all possible character combinations) until it finds the correct one. 

**Why this project is important in cybersecurity?**
This project perfectly demonstrates the constant "cat and mouse" game in cybersecurity. By learning how attackers break into systems (brute-forcing), we can design better defenses (hashing, lockouts, and delays). It helps students transition from basic programming to writing secure, defensive code.

---

## 🔹 2. Features Required

### ✅ Secure Login System
* **User registration:** Allows creation of new accounts (username + password).
* **Secure Storage:** Uses Python's built-in `hashlib` (SHA-256) to convert plain text passwords into unreadable hashes before saving to a file (`users.json`).
* **Login functionality:** Verifies user identity securely.
* **No Plain-Text Passwords:** The system never stores the actual password, preventing data exposure if the database is stolen.

### ✅ Security Features
* **Limit login attempts:** Users get a maximum of 3 failed attempts.
* **Account lock:** The account temporarily locks down after 3 failed attempts.
* **Intentional Delay:** Added a time delay (e.g., 2 seconds) after every failed login to slow down rapid automated attacks.
* **Generic Error Messages:** Displays "Invalid username or password" without revealing whether the username exists or not.

### ✅ Brute Force Attack Simulation
* **Automation:** Provided a Python script (`brute_force.py`) that tries passwords automatically.
* **Wordlist Usage:** Reads passwords line-by-line from a text file (`wordlist.txt`).
* **Real-time Console Output:** Shows exactly which password the attacker script is attempting.
* **Attack Results:** Displays whether the attack succeeded (and prints the cracked password) or failed due to account lockout.

---

## 🔹 3. Implementation Details

* **Language:** Python
* **Storage mechanism:** File handling via `json` module to act as a simple database.
* **Simplicity:** Avoiding complex databases (like MySQL) or external libraries (like `bcrypt`) to ensure the code remains extremely beginner-friendly and does not require complex `pip install` setups.
* **Code Comments:** Every major logical step in the code is commented for simple understanding.

---

## 🔹 4. Code Structure

The project has been divided logically:

1. **`secure_login.py` (The Defense)**
   - **User Registration Module:** Handles taking initial user inputs and hashing.
   - **Password Hashing Implementation:** The `hash_password()` standardizes text into SHA-256 hash objects.
   - **Login System Module:** The `authenticate()` checks credentials and calculates time remaining on lockouts.
   - **Security Enhancements:** Delay handling via the `time` module.

2. **`brute_force.py` (The Offense)**
   - **Brute Force Attack Script:** Simulates form submissions rapidly by iterating over the `wordlist.txt` collection.

3. **`wordlist.txt` (The Asset)**
   - Text file serving as the dictionary payload.

---

## 🔹 5. Demonstration Flow (React UI Edition)

This project has been massively upgraded from a basic Command-Line interface to a premium web-application architecture. It is split into a **Python API Backend (Flask)** and a **React Frontend (Vite)**.

### How to Run the Project

You need to run TWO terminal windows simultaneously, just like any modern web architecture:

**Terminal 1: Start the Python Backend**
```cmd
pip install flask flask-cors
python server.py
```
*(This starts the API on port 5000, listening for login and attack requests).*

**Terminal 2: Start the React Frontend**
```cmd
cd frontend
npm install
npm run dev
```
*(This starts the UI. It will give you a local URL like `http://localhost:5173` to open in your browser).*

**Testing Flow on the Web:**
1. **Register User:** Go to the "Register" tab to create an account. It talks to the Flask API to save it in `users.json`.
2. **Secure Login:** Go to the "Secure Login" tab. Test it normally.
3. **Simulate Attack:** Go to the "Brute Force" tab. Type your test username and hit "Launch Attack". Watch the React app pull words from the python API and rapidly test the login endpoint until the server triggers a lockout!

---

## 🔹 6. Alternative Method (Original CLI Script)

**Successful normal login:**
```text
=== SECURE LOGIN SYSTEM ===
2. Login
Enter your username: john
Enter your password: password123

Authenticating...
Login Successful! Authentication Granted.
```

**Failed login & Account locked:**
```text
Enter your password: wrongpass

Authenticating...
Invalid username or password. Remaining attempts: 2
...
[LOCKED] Max attempts reached. Account locked for 30 seconds.
```

**Brute Force Attack Success (if lockouts were disabled):**
```text
====================================
  INITIATING BRUTE FORCE ATTACK     
====================================
Attempt 1: Trying password -> 'qwerty'
[-] FAILED: Invalid username or password. Remaining attempts: 2
Attempt 2: Trying password -> 'dragon'

[+] ATTACK SUCCESSFUL!
[+] The password is: dragon
```

---

## 🔹 7. Concepts Explanation (For Viva)

Explain these common questions in simple words:

* **Hashing:** Hashing is taking a piece of data (like a password) and running it through a math formula to turn it into an unreadable string of letters and numbers. It is a one-way street; you can't reverse the hash back into the password. 
* **Brute force attack:** Trying every single key on your keychain to see which one opens the door.
* **Authentication:** Verifying *who* you are. (e.g., showing your ID card at the building entrance).
* **Authorization:** Deciding *what* you are allowed to do. (e.g., your ID card lets you into the lobby, but not the server room).
* **Why limiting attempts is important:** If you allow unlimited guesses, an attacker using a computer program can try 10,000 passwords a second and will eventually guess correctly. Limiting it to 3 attempts makes brute-forcing mathematically impossible before getting blocked.

---

## 🔹 8. Improvements (Optional Future Scopes)

Suggest these future enhancements to show the faculty you thought ahead:

* **CAPTCHA Integration:** Add an image challenge to prove the submitter is a human, eliminating automated scripts entirely.
* **MFA or OTP-based login:** Require a One-Time-Password sent to an email or phone as a second layer of security.
* **Database integration:** Migrate from simple JSON arrays to a robust database structure (SQLite/MySQL) for real-world scaling.
* **GUI using Tkinter:** Move away from Command-Line Interface to a graphical window with text boxes and buttons.

---

## 🔹 9. Additional Documentation (Viva Prep)

**Short project description:**
"My project is a secure Python-based authentication program that demonstrates defensive programming using hashed passwords and rate-limiting. It includes a supplementary script that simulates a dictionary-based brute force attack to prove the effectiveness of the implemented security measures."

**Key Point to emphasize to faculty:**
Make sure to emphasize that you never store plain text passwords. Mention that even if the `users.json` file is compromised, the attacker still doesn't know the real passwords because of the SHA-256 hashing.

**Possible Questions and Answers:**
- **Q**: *Why did you use SHA-256 instead of Base64?*
  - **A**: Because Base64 is encoding (reversible), whereas SHA-256 is hashing (irreversible). Passwords must never be reversible.
- **Q**: *What happens if the lockout expires?*
  - **A**: The user account goes back to 0 failed attempts and is permitted to try to log in again.
- **Q**: *How does the delay help?*
  - **A**: A 2-second delay drastically slows down an automated script. If a wordlist has 100,000 words, a script without a delay finishes in seconds. A script hitting a 2-second delay takes over 55 hours.
