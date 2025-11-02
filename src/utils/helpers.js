const formatDate = (date) => {
    return new Date(date).toLocaleString();
};

const generateUniqueId = () => {
    return `id_${Math.random().toString(36).substr(2, 9)}`;
};

const isValidEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
};

module.exports = {
    formatDate,
    generateUniqueId,
    isValidEmail
};