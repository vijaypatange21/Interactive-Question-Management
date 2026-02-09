import { create } from 'zustand';
import { fetchSheetData } from '../services/api';
import { normalizeApiData, generateId, reorderArray } from '../utils/dataHelpers';

const useQuestionStore = create((set, get) => ({
    // State
    sheet: null,
    topics: [],
    questions: [],
    loading: false,
    error: null,

    // Actions

    /**
     * Loads initial data from API
     */
    loadData: async () => {
        set({ loading: true, error: null });
        try {
            const data = await fetchSheetData();
            const normalized = normalizeApiData(data);

            set({
                sheet: normalized.sheet,
                topics: normalized.topics,
                questions: normalized.questions,
                loading: false
            });

            // Save to localStorage
            localStorage.setItem('questionSheetData', JSON.stringify({
                sheet: normalized.sheet,
                topics: normalized.topics,
                questions: normalized.questions
            }));

        } catch (error) {
            set({ error: error.message, loading: false });
        }
    },

    /**
     * Loads data from localStorage if available
     */
    loadFromLocalStorage: () => {
        try {
            const savedData = localStorage.getItem('questionSheetData');
            if (savedData) {
                const { sheet, topics, questions } = JSON.parse(savedData);
                set({ sheet, topics, questions });
                return true;
            }
            return false;
        } catch (error) {
            console.error('Failed to load from localStorage:', error);
            return false;
        }
    },

    /**
     * Saves current state to localStorage
     */
    saveToLocalStorage: () => {
        const { sheet, topics, questions } = get();
        localStorage.setItem('questionSheetData', JSON.stringify({
            sheet,
            topics,
            questions
        }));
    },

    // Topic CRUD operations

    addTopic: (topicName) => {
        const newTopic = {
            id: generateId(),
            name: topicName,
            questions: []
        };

        set(state => ({
            topics: [...state.topics, newTopic]
        }));

        get().saveToLocalStorage();
    },

    updateTopic: (topicId, updates) => {
        set(state => ({
            topics: state.topics.map(topic =>
                topic.id === topicId ? { ...topic, ...updates } : topic
            ),
            questions: state.questions.map(q =>
                q.topic === state.topics.find(t => t.id === topicId)?.name
                    ? { ...q, topic: updates.name || q.topic }
                    : q
            )
        }));

        get().saveToLocalStorage();
    },

    deleteTopic: (topicId) => {
        const topicToDelete = get().topics.find(t => t.id === topicId);

        set(state => ({
            topics: state.topics.filter(topic => topic.id !== topicId),
            questions: state.questions.filter(q => q.topic !== topicToDelete?.name)
        }));

        get().saveToLocalStorage();
    },

    reorderTopics: (fromIndex, toIndex) => {
        set(state => ({
            topics: reorderArray(state.topics, fromIndex, toIndex)
        }));

        get().saveToLocalStorage();
    },

    // Question CRUD operations

    addQuestion: (questionData) => {
        const newQuestion = {
            _id: generateId(),
            ...questionData,
            questionId: {
                ...questionData.questionId,
                _id: generateId()
            },
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            isSolved: false
        };

        set(state => {
            // Add question to state
            const updatedQuestions = [...state.questions, newQuestion];

            // Add question to the topic's questions array
            const updatedTopics = state.topics.map(topic =>
                topic.name === questionData.topic
                    ? { ...topic, questions: [...topic.questions, newQuestion] }
                    : topic
            );

            return {
                questions: updatedQuestions,
                topics: updatedTopics
            };
        });

        get().saveToLocalStorage();
    },

    updateQuestion: (questionId, updates) => {
        set(state => {
            const oldQuestion = state.questions.find(q => q._id === questionId);
            const updatedQuestions = state.questions.map(question =>
                question._id === questionId
                    ? { ...question, ...updates, updatedAt: new Date().toISOString() }
                    : question
            );

            // Update in topics as well
            const updatedTopics = state.topics.map(topic => {
                // Remove from old topic if topic changed
                if (oldQuestion?.topic !== updates.topic && topic.name === oldQuestion?.topic) {
                    return {
                        ...topic,
                        questions: topic.questions.filter(q => q._id !== questionId)
                    };
                }

                // Add to new topic if topic changed
                if (oldQuestion?.topic !== updates.topic && topic.name === updates.topic) {
                    const updatedQuestion = updatedQuestions.find(q => q._id === questionId);
                    return {
                        ...topic,
                        questions: [...topic.questions, updatedQuestion]
                    };
                }

                // Update in current topic
                if (topic.name === oldQuestion?.topic || topic.name === updates.topic) {
                    return {
                        ...topic,
                        questions: topic.questions.map(q =>
                            q._id === questionId ? { ...q, ...updates } : q
                        )
                    };
                }

                return topic;
            });

            return {
                questions: updatedQuestions,
                topics: updatedTopics
            };
        });

        get().saveToLocalStorage();
    },

    deleteQuestion: (questionId) => {
        const questionToDelete = get().questions.find(q => q._id === questionId);

        set(state => ({
            questions: state.questions.filter(q => q._id !== questionId),
            topics: state.topics.map(topic =>
                topic.name === questionToDelete?.topic
                    ? { ...topic, questions: topic.questions.filter(q => q._id !== questionId) }
                    : topic
            )
        }));

        get().saveToLocalStorage();
    },

    reorderQuestions: (topicId, fromIndex, toIndex) => {
        set(state => ({
            topics: state.topics.map(topic =>
                topic.id === topicId
                    ? { ...topic, questions: reorderArray(topic.questions, fromIndex, toIndex) }
                    : topic
            )
        }));

        get().saveToLocalStorage();
    },

    toggleQuestionSolved: (questionId) => {
        set(state => ({
            questions: state.questions.map(q =>
                q._id === questionId ? { ...q, isSolved: !q.isSolved } : q
            ),
            topics: state.topics.map(topic => ({
                ...topic,
                questions: topic.questions.map(q =>
                    q._id === questionId ? { ...q, isSolved: !q.isSolved } : q
                )
            }))
        }));

        get().saveToLocalStorage();
    }
}));

export default useQuestionStore;
