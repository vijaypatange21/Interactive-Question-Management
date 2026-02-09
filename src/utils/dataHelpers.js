// Utility functions for data manipulation

/**
 * Generates a unique ID for new items
 * @returns {string} A unique ID
 */
export function generateId() {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Reorders an array by moving an item from one index to another
 * @param {Array} array - The array to reorder
 * @param {number} fromIndex - The current index of the item
 * @param {number} toIndex - The target index
 * @returns {Array} A new reordered array
 */
export function reorderArray(array, fromIndex, toIndex) {
    const result = Array.from(array);
    const [removed] = result.splice(fromIndex, 1);
    result.splice(toIndex, 0, removed);
    return result;
}

/**
 * Groups questions by topic
 * @param {Array} questions - Array of question objects
 * @returns {Object} Object with topics as keys and arrays of questions as values
 */
export function groupQuestionsByTopic(questions) {
    return questions.reduce((acc, question) => {
        const topic = question.topic || 'Uncategorized';
        if (!acc[topic]) {
            acc[topic] = [];
        }
        acc[topic].push(question);
        return acc;
    }, {});
}

/**
 * Validates a topic object
 * @param {Object} topic - The topic object to validate
 * @returns {Object} Validation result with isValid and errors
 */
export function validateTopic(topic) {
    const errors = {};

    if (!topic.name || topic.name.trim() === '') {
        errors.name = 'Topic name is required';
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
}

/**
 * Validates a question object
 * @param {Object} question - The question object to validate
 * @returns {Object} Validation result with isValid and errors
 */
export function validateQuestion(question) {
    const errors = {};

    if (!question.title || question.title.trim() === '') {
        errors.title = 'Question title is required';
    }

    if (!question.topic) {
        errors.topic = 'Topic is required';
    }

    if (!question.difficulty) {
        errors.difficulty = 'Difficulty is required';
    }

    if (question.questionId?.problemUrl && !isValidUrl(question.questionId.problemUrl)) {
        errors.problemUrl = 'Invalid URL format';
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
}

/**
 * Checks if a string is a valid URL
 * @param {string} url - The URL string to validate
 * @returns {boolean} True if valid URL
 */
function isValidUrl(url) {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
}

/**
 * Normalizes the API response data structure
 * @param {Object} apiData - Raw API response data
 * @returns {Object} Normalized data structure
 */
export function normalizeApiData(apiData) {
    const { sheet, questions } = apiData;

    // Create a map of questions by topic
    const questionsByTopic = groupQuestionsByTopic(questions);

    // Build topics array from topicOrder
    const topics = sheet.config.topicOrder.map(topicName => {
        const topicQuestions = questionsByTopic[topicName] || [];

        return {
            id: topicName.toLowerCase().replace(/\s+/g, '-'),
            name: topicName,
            questions: topicQuestions
        };
    });

    return {
        sheet: {
            id: sheet._id,
            name: sheet.name,
            description: sheet.description,
            slug: sheet.slug,
        },
        topics,
        questions
    };
}

/**
 * Gets difficulty color class
 * @param {string} difficulty - The difficulty level
 * @returns {string} Tailwind color class
 */
export function getDifficultyColor(difficulty) {
    const difficultyLower = difficulty?.toLowerCase() || '';

    switch (difficultyLower) {
        case 'easy':
            return 'bg-green-100 text-green-800 border-green-200';
        case 'medium':
            return 'bg-yellow-100 text-yellow-800 border-yellow-200';
        case 'hard':
            return 'bg-red-100 text-red-800 border-red-200';
        default:
            return 'bg-gray-100 text-gray-800 border-gray-200';
    }
}

/**
 * Gets platform icon/label
 * @param {string} platform - The platform name
 * @returns {string} Platform display name
 */
export function getPlatformLabel(platform) {
    const platformMap = {
        leetcode: 'LeetCode',
        interviewbit: 'InterviewBit',
        tuf: 'TakeUForward',
        spoj: 'SPOJ'
    };

    return platformMap[platform?.toLowerCase()] || platform || 'Other';
}
