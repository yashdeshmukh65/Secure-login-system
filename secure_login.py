import hashlib
import json
import os
import time

USER_DB_FILE = "users.json"
MAX_ATTEMPTS = 3
DELAY_AFTER_FAILED = 2  # seconds
LOCKOUT_TIME = 30  # seconds - shortened for easier demonstration

def load_users():
    """Loads users from the JSON file."""
    if not os.path.exists(USER_DB_FILE):
        return {}
    with open(USER_DB_FILE, "r") as file:
        return json.load(file)

def save_users(users):
    """Saves users into the JSON file."""
    with open(USER_DB_FILE, "w") as file:
        json.dump(users, file, indent=4)

def hash_password(password):
    """Converts plain text password into a secure hash using SHA-256."""
    encoded_pass = password.encode('utf-8')
    hash_obj = hashlib.sha256(encoded_pass)
    return hash_obj.hexdigest()

def register_user(username, password):
    """Core logic to register a new user."""
    users = load_users()
    if username in users:
        return False, "Username already exists!"

    hashed_pass = hash_password(password)
    
    # Store the user with initial security attributes
    users[username] = {
        "password": hashed_pass,
        "failed_attempts": 0,
        "lockout_until": 0
    }
    
    save_users(users)
    return True, "Registration successful! Password stored securely as a hash."

def authenticate(username, password):
    """
    Core logic to authenticate a user. 
    This function is also used by our brute force script to simulate login requests.
    """
    users = load_users()
    
    if username not in users:
        # Delay protects against identifying valid usernames quickly
        time.sleep(DELAY_AFTER_FAILED)
        return False, "Invalid username or password."
        
    user_data = users[username]
    current_time = time.time()
    
    # 1. Check if Account is Locked
    if current_time < user_data.get("lockout_until", 0):
        remaining = int(user_data["lockout_until"] - current_time)
        return False, f"[LOCKED] Account locked. Try again in {remaining} seconds."

    # 2. Check Password Hash
    hashed_pass = hash_password(password)
    
    if hashed_pass == user_data["password"]:
        user_data["failed_attempts"] = 0
        save_users(users)
        return True, "Login Successful! Authentication Granted."
    else:
        # 3. Handle Failed Login (Increment Attempts, Apply Lockout, Apply Delay)
        user_data["failed_attempts"] += 1
        
        if user_data["failed_attempts"] >= MAX_ATTEMPTS:
            user_data["lockout_until"] = current_time + LOCKOUT_TIME
            user_data["failed_attempts"] = 0 # Reset attempts after applying lockout
            save_users(users)
            return False, f"[LOCKED] Max attempts reached. Account locked for {LOCKOUT_TIME} seconds."
            
        save_users(users)
        time.sleep(DELAY_AFTER_FAILED) # Slow down automatic scripts
        remaining_attempts = MAX_ATTEMPTS - user_data["failed_attempts"]
        return False, f"Invalid username or password. Remaining attempts: {remaining_attempts}"

def cli_register():
    print("\n--- User Registration ---")
    username = input("Enter a new username: ").strip()
    password = input("Enter a secure password: ").strip()
    
    success, message = register_user(username, password)
    print(message)

def cli_login():
    print("\n--- Secure Login ---")
    username = input("Enter your username: ").strip()
    password = input("Enter your password: ").strip()
    
    print("\nAuthenticating...")
    success, message = authenticate(username, password)
    print(message)

def main():
    while True:
        print("\n=== SECURE LOGIN SYSTEM ===")
        print("1. Register")
        print("2. Login")
        print("3. Exit")
        choice = input("Select an option (1-3): ")
        
        if choice == '1':
            cli_register()
        elif choice == '2':
            cli_login()
        elif choice == '3':
            print("Exiting...")
            break
        else:
            print("Invalid choice.")

if __name__ == "__main__":
    main()
