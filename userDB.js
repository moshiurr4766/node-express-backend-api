const fs = require('fs');
const path = require('path');

const usersFile = path.join(__dirname, 'users.json');

// Initialize users file if it doesn't exist
if (!fs.existsSync(usersFile)) {
    fs.writeFileSync(usersFile, JSON.stringify([], null, 2));
}

const getAllUsers = () => {
    try {
        const data = fs.readFileSync(usersFile, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
};

const saveUsers = (users) => {
    try {
        fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
        return true;
    } catch (error) {
        console.error('Error saving users:', error);
        return false;
    }
};

const createUser = (userData) => {
    const users = getAllUsers();
    const newUser = {
        id: Date.now().toString(),
        ...userData,
        createdAt: new Date().toISOString()
    };
    users.push(newUser);
    saveUsers(users);
    return newUser;
};

const findUserByEmail = (email) => {
    const users = getAllUsers();
    return users.find(user => user.email === email);
};

const findUserById = (id) => {
    const users = getAllUsers();
    return users.find(user => user.id === id);
};

const updateUser = (id, updateData) => {
    const users = getAllUsers();
    const index = users.findIndex(user => user.id === id);
    if (index !== -1) {
        users[index] = { ...users[index], ...updateData };
        saveUsers(users);
        return users[index];
    }
    return null;
};

const deleteUser = (id) => {
    const users = getAllUsers();
    const filtered = users.filter(user => user.id !== id);
    saveUsers(filtered);
    return true;
};

module.exports = {
    getAllUsers,
    saveUsers,
    createUser,
    findUserByEmail,
    findUserById,
    updateUser,
    deleteUser
};
