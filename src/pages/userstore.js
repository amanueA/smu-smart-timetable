// Registered users live in localStorage, so accounts only exist in this browser.
const USERS_KEY = "app_users";
const ITERATIONS = 600000;

const toHex = bytes => Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");
const fromHex = hex => Uint8Array.from(hex.match(/../g), h => parseInt(h, 16));

function readUsers() {
    try {
        const users = JSON.parse(localStorage.getItem(USERS_KEY));
        return Array.isArray(users) ? users : [];
    } catch {
        return [];
    }
}

function findUser(username) {
    return readUsers().find(u => u.username.toLowerCase() === username.toLowerCase());
}

async function hashPassword(password, salt) {
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, [
        "deriveBits",
    ]);
    const bits = await crypto.subtle.deriveBits(
        { name: "PBKDF2", hash: "SHA-256", salt, iterations: ITERATIONS },
        key,
        256,
    );
    return toHex(new Uint8Array(bits));
}

// Both functions return { user } on success or { error } with a message to show.
export async function registerUser(rawUsername, password) {
    const username = rawUsername.trim();
    if (!username || !password) return { error: "Enter a username and password." };
    if (findUser(username)) return { error: "That username is already taken." };

    const salt = crypto.getRandomValues(new Uint8Array(16));
    const passwordHash = await hashPassword(password, salt);
    const newUser = { username, salt: toHex(salt), passwordHash };
    localStorage.setItem(USERS_KEY, JSON.stringify([...readUsers(), newUser]));
    return { user: { username } };
}

export async function verifyUser(rawUsername, password) {
    const found = findUser(rawUsername.trim());
    if (!found || (await hashPassword(password, fromHex(found.salt))) !== found.passwordHash) {
        return { error: "Incorrect username or password." };
    }
    return { user: { username: found.username } };
}
