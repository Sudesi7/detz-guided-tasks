// src/utils/getUserData.js

/**
 * Refactored from a callback-based version to a Promise-based modern function.
 * Simulates fetching user data asynchronously.
 *
 * @param {number} userId - The ID of the user to fetch.
 * @returns {Promise<Object>} Resolves with user data or rejects with an error message.
 */
const getUserData = (userId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId === 1) {
        resolve({ id: 1, name: "Alice" });
      } else {
        reject("User not found");
      }
    }, 500);
  });
};

export default getUserData;
