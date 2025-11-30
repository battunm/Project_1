const STORAGE_KEY_USERS = 'cert_tracker_users';
const STORAGE_KEY_SESSION = 'cert_tracker_session';

export const AuthService = {
    getUsers: () => {
        const users = localStorage.getItem(STORAGE_KEY_USERS);
        return users ? JSON.parse(users) : [];
    },

    saveUsers: (users) => {
        localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
    },

    register: (role, email, username, password) => {
        const users = AuthService.getUsers();
        if (users.find(u => u.email === email)) {
            throw new Error('Email already exists');
        }
        if (users.find(u => u.username === username)) {
            throw new Error('Username already exists');
        }
        const newUser = { id: Date.now(), role, email, username, password };
        users.push(newUser);
        AuthService.saveUsers(users);
        return newUser;
    },

    login: (role, email, password) => {
        const users = AuthService.getUsers();
        const user = users.find(u => u.email === email && u.password === password && u.role === role);
        if (!user) {
            throw new Error('Invalid credentials');
        }
        localStorage.setItem(STORAGE_KEY_SESSION, JSON.stringify(user));
        return user;
    },

    logout: () => {
        localStorage.removeItem(STORAGE_KEY_SESSION);
    },

    getCurrentUser: () => {
        const user = localStorage.getItem(STORAGE_KEY_SESSION);
        return user ? JSON.parse(user) : null;
    },

    updateUser: (updatedUser) => {
        const users = AuthService.getUsers();
        const index = users.findIndex(u => u.id === updatedUser.id);
        if (index !== -1) {
            users[index] = updatedUser;
            AuthService.saveUsers(users);

            // If updating the currently logged-in user, update session too
            const currentUser = AuthService.getCurrentUser();
            if (currentUser && currentUser.id === updatedUser.id) {
                localStorage.setItem(STORAGE_KEY_SESSION, JSON.stringify(updatedUser));
            }
            return updatedUser;
        }
        throw new Error('User not found');
    },

    resetPassword: (role, email, newPassword) => {
        const users = AuthService.getUsers();
        const user = users.find(u => u.email === email && u.role === role);

        if (!user) {
            throw new Error('No account found with this email address');
        }

        // Update the password
        user.password = newPassword;
        AuthService.saveUsers(users);

        return user;
    }
};
