import { useState } from 'react';
import { validateTopic } from '../utils/dataHelpers';

export default function TopicForm({ onSubmit, onCancel, initialData = null }) {
    const [name, setName] = useState(initialData?.name || '');
    const [errors, setErrors] = useState({});

    const handleSubmit = (e) => {
        e.preventDefault();

        const topicData = { name: name.trim() };
        const validation = validateTopic(topicData);

        if (!validation.isValid) {
            setErrors(validation.errors);
            return;
        }

        onSubmit(topicData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="topic-name" className="block text-sm font-medium text-gray-700 mb-2">
                    Topic Name
                </label>
                <input
                    id="topic-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors({ ...errors, name: null });
                    }}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-shadow ${errors.name ? 'border-red-500' : 'border-gray-300'
                        }`}
                    placeholder="e.g., Dynamic Programming"
                    autoFocus
                />
                {errors.name && (
                    <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                )}
            </div>

            <div className="flex gap-3 justify-end pt-4">
                <button
                    type="button"
                    onClick={onCancel}
                    className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="px-4 py-2 text-white bg-primary-600 hover:bg-primary-700 rounded-lg transition-colors"
                >
                    {initialData ? 'Update Topic' : 'Add Topic'}
                </button>
            </div>
        </form>
    );
}
