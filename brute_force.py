import time
from secure_login import authenticate, load_users

WORDLIST_FILE = "wordlist.txt"

def run_brute_force(target_username):
    print("====================================")
    print("  INITIATING BRUTE FORCE ATTACK     ")
    print("====================================")
    
    # Check if target exists
    users = load_users()
    if target_username not in users:
        print(f"Error: Target username '{target_username}' does not exist in the database.")
        return

    try:
        with open(WORDLIST_FILE, 'r') as file:
            passwords = [line.strip() for line in file.readlines()]
    except FileNotFoundError:
        print(f"Error: {WORDLIST_FILE} not found! Please create it.")
        return

    print(f"Target Account: {target_username}")
    print(f"Loaded {len(passwords)} passwords from wordlist.\n")
    
    start_time = time.time()
    
    for attempt_num, password in enumerate(passwords, 1):
        print(f"Attempt {attempt_num}: Trying password -> '{password}'")
        
        # We use the authenticate function from our login system
        # This simulates an attacker submitting a webpage form over and over
        success, message = authenticate(target_username, password)
        
        if success:
            print(f"\n[+] ATTACK SUCCESSFUL!")
            print(f"[+] The password is: {password}")
            break
        else:
            print(f"[-] FAILED: {message}")
            
            # If the server locked the account, the attacker might as well stop (or wait)
            if "[LOCKED]" in message:
                print("\n[!] The Defensive System has thwarted the attack!")
                print("[!] Account is locked. Attack script halting to avoid detection/wasted time.")
                break
                
    end_time = time.time()
    print(f"\nAttack simulation finished in {round(end_time - start_time, 2)} seconds.")

if __name__ == "__main__":
    target = input("Enter the username you want to attack: ").strip()
    run_brute_force(target)
