import { Plus, BookOpen, CheckCircle2, Target } from 'lucide-react';
import useQuestionStore from '../store/useQuestionStore';
import { useState } from 'react';
import Modal from './Modal';
import TopicForm from './TopicForm';

export default function Header() {
    const { sheet, topics, questions } = useQuestionStore();
    const addTopic = useQuestionStore(state => state.addTopic);
    const [showAddTopic, setShowAddTopic] = useState(false);

    const totalQuestions = questions.length;
    const solvedCount = questions.filter(q => q.isSolved).length;
    const progressPercentage = totalQuestions > 0 ? (solvedCount / totalQuestions) * 100 : 0;

    const handleAddTopic = (topicData) => {
        addTopic(topicData.name);
        setShowAddTopic(false);
    };

    return (
        <>
            <header className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white shadow-xl relative overflow-hidden">
                {/* Background decoration */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-y-6"></div>

                <div className="max-w-7xl mx-auto px-6 py-10 relative z-10">
                    {/* Top section with title and button */}
                    <div className="flex items-start justify-between mb-6">
                        <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                                    <BookOpen className="w-6 h-6" />
                                </div>
                                <h1 className="text-4xl font-bold tracking-tight">{sheet?.name || 'Question Sheet'}</h1>
                            </div>
                            <p className="text-primary-100 text-lg max-w-3xl leading-relaxed">
                                {sheet?.description || 'Master your coding interview preparation with organized practice'}
                            </p>
                        </div>

                        <button
                            onClick={() => setShowAddTopic(true)}
                            className="flex items-center gap-2 px-5 py-3 bg-white text-primary-700 rounded-xl hover:bg-primary-50 hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
                        >
                            <Plus className="w-5 h-5" />
                            Add Topic
                        </button>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                        {/* Topics Card */}
                        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 hover:bg-white/15 transition-all duration-200">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-primary-200 text-sm font-medium mb-1">Topics</p>
                                    <p className="text-3xl font-bold">{topics.length}</p>
                                </div>
                                <div className="p-3 bg-white/10 rounded-xl">
                                    <Target className="w-6 h-6" />
                                </div>
                            </div>
                        </div>

                        {/* Questions Card */}
                        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 hover:bg-white/15 transition-all duration-200">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-primary-200 text-sm font-medium mb-1">Total Questions</p>
                                    <p className="text-3xl font-bold">{totalQuestions}</p>
                                </div>
                                <div className="p-3 bg-white/10 rounded-xl">
                                    <BookOpen className="w-6 h-6" />
                                </div>
                            </div>
                        </div>

                        {/* Progress Card */}
                        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 hover:bg-white/15 transition-all duration-200">
                            <div className="flex items-center justify-between mb-3">
                                <div>
                                    <p className="text-primary-200 text-sm font-medium mb-1">Solved</p>
                                    <p className="text-3xl font-bold">{solvedCount} <span className="text-xl text-primary-200">/ {totalQuestions}</span></p>
                                </div>
                                <div className="p-3 bg-white/10 rounded-xl">
                                    <CheckCircle2 className="w-6 h-6" />
                                </div>
                            </div>
                            {/* Progress bar */}
                            <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-green-400 to-emerald-400 rounded-full transition-all duration-500 ease-out"
                                    style={{ width: `${progressPercentage}%` }}
                                />
                            </div>
                            <p className="text-primary-100 text-xs mt-2 font-medium">{progressPercentage.toFixed(1)}% Complete</p>
                        </div>
                    </div>
                </div>
            </header>

            <Modal
                isOpen={showAddTopic}
                onClose={() => setShowAddTopic(false)}
                title="Add New Topic"
            >
                <TopicForm
                    onSubmit={handleAddTopic}
                    onCancel={() => setShowAddTopic(false)}
                />
            </Modal>
        </>
    );
}
