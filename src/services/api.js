// API Service for fetching and managing question sheet data

const API_BASE_URL = 'https://node.codolio.com/api/question-tracker/v1';

/**
 * Fetches the sheet data from the Codolio API
 * @param {string} slug - The sheet slug (e.g., 'striver-sde-sheet')
 * @returns {Promise<Object>} The sheet data including topics and questions
 */
export async function fetchSheetData(slug = 'striver-sde-sheet') {
    try {
        const response = await fetch(`${API_BASE_URL}/sheet/public/get-sheet-by-slug/${slug}`);

        if (!response.ok) {
            throw new Error(`Failed to fetch sheet data: ${response.statusText}`);
        }

        const data = await response.json();

        if (data.status.success && data.data) {
            return data.data;
        } else {
            throw new Error(data.status.message || 'Failed to fetch sheet data');
        }
    } catch (error) {
        console.error('Error fetching sheet data:', error);
        throw error;
    }
}

/**
 * Mock function to simulate creating a new topic
 * In a real app, this would make a POST request to the backend
 */
export async function createTopic(topicData) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true, data: topicData };
}

/**
 * Mock function to simulate updating a topic
 */
export async function updateTopic(topicId, topicData) {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true, data: { id: topicId, ...topicData } };
}

/**
 * Mock function to simulate deleting a topic
 */
export async function deleteTopic(topicId) {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true, id: topicId };
}

/**
 * Mock function to simulate creating a question
 */
export async function createQuestion(questionData) {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true, data: questionData };
}

/**
 * Mock function to simulate updating a question
 */
export async function updateQuestion(questionId, questionData) {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true, data: { _id: questionId, ...questionData } };
}

/**
 * Mock function to simulate deleting a question
 */
export async function deleteQuestion(questionId) {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true, id: questionId };
}
