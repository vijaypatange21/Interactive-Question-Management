import { useState } from 'react';
import { validateQuestion } from '../utils/dataHelpers';

const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];
const PLATFORMS = ['leetcode', 'interviewbit', 'tuf', 'spoj', 'other'];

export default function QuestionForm({ onSubmit, onCancel, initialData = null, topics = [] }) {
    const [formData, setFormData] = useState({
        title: initialData?.title || '',
        topic: initialData?.topic || '',
        difficulty: initialData?.questionId?.difficulty || 'Medium',
        platform: initialData?.questionId?.platform || 'leetcode',
        problemUrl: initialData?.questionId?.problemUrl || '',
        resource: initialData?.resource || '',
    });
    const [errors, setErrors] = useState({});

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: null }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const questionData = {
            title: formData.title.trim(),
            topic: formData.topic,
            resource: formData.resource.trim(),
            questionId: {
                difficulty: formData.difficulty,
                platform: formData.platform,
                problemUrl: formData.problemUrl.trim(),
                name: formData.title.trim(),
            }
        };

        const validation = validateQuestion(questionData);

        if (!validation.isValid) {
            setErrors(validation.errors);
            return;
        }

        onSubmit(questionData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="q-title" className="block text-sm font-medium text-gray-700 mb-2">
                    Question Title *
                </label>
                <input
                    id="q-title"
                    type="text"
                    value={formData.title}
                    onChange={(e) => handleChange('title', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${errors.title ? 'border-red-500' : 'border-gray-300'
                        }`}
                    placeholder="e.g., Two Sum"
                />
                {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label htmlFor="q-topic" className="block text-sm font-medium text-gray-700 mb-2">
                        Topic *
                    </label>
                    <select
                        id="q-topic"
                        value={formData.topic}
                        onChange={(e) => handleChange('topic', e.target.value)}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${errors.topic ? 'border-red-500' : 'border-gray-300'
                            }`}
                    >
                        <option value="">Select a topic</option>
                        {topics.map((topic) => (
                            <option key={topic.id} value={topic.name}>
                                {topic.name}
                            </option>
                        ))}
                    </select>
                    {errors.topic && <p className="mt-1 text-sm text-red-600">{errors.topic}</p>}
                </div>

                <div>
                    <label htmlFor="q-difficulty" className="block text-sm font-medium text-gray-700 mb-2">
                        Difficulty *
                    </label>
                    <select
                        id="q-difficulty"
                        value={formData.difficulty}
                        onChange={(e) => handleChange('difficulty', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                        {DIFFICULTIES.map((diff) => (
                            <option key={diff} value={diff}>
                                {diff}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div>
                <label htmlFor="q-platform" className="block text-sm font-medium text-gray-700 mb-2">
                    Platform
                </label>
                <select
                    id="q-platform"
                    value={formData.platform}
                    onChange={(e) => handleChange('platform', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                    {PLATFORMS.map((platform) => (
                        <option key={platform} value={platform}>
                            {platform.charAt(0).toUpperCase() + platform.slice(1)}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label htmlFor="q-url" className="block text-sm font-medium text-gray-700 mb-2">
                    Problem URL
                </label>
                <input
                    id="q-url"
                    type="url"
                    value={formData.problemUrl}
                    onChange={(e) => handleChange('problemUrl', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${errors.problemUrl ? 'border-red-500' : 'border-gray-300'
                        }`}
                    placeholder="https://leetcode.com/problems/..."
                />
                {errors.problemUrl && <p className="mt-1 text-sm text-red-600">{errors.problemUrl}</p>}
            </div>

            <div>
                <label htmlFor="q-resource" className="block text-sm font-medium text-gray-700 mb-2">
                    Resource URL (Optional)
                </label>
                <input
                    id="q-resource"
                    type="url"
                    value={formData.resource}
                    onChange={(e) => handleChange('resource', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="https://youtube.com/..."
                />
                <p className="mt-1 text-xs text-gray-500">Tutorial or explanation video/article link</p>
            </div>

            <div className="flex gap-3 justify-end pt-4 border-t">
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
                    {initialData ? 'Update Question' : 'Add Question'}
                </button>
            </div>
        </form>
    );
}
