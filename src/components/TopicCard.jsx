import { useState } from 'react';
import { ChevronDown, ChevronRight, Edit2, Trash2, Plus, GripVertical, CheckCircle2 } from 'lucide-react';
import QuestionItem from './QuestionItem';
import Modal from './Modal';
import TopicForm from './TopicForm';
import QuestionForm from './QuestionForm';
import ConfirmDialog from './ConfirmDialog';
import useQuestionStore from '../store/useQuestionStore';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
    SortableContext,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';

export default function TopicCard({ topic, index }) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [showEditTopic, setShowEditTopic] = useState(false);
    const [showAddQuestion, setShowAddQuestion] = useState(false);
    const [editingQuestion, setEditingQuestion] = useState(null);
    const [deleteConfirm, setDeleteConfirm] = useState(null);

    const topics = useQuestionStore(state => state.topics);
    const updateTopic = useQuestionStore(state => state.updateTopic);
    const deleteTopic = useQuestionStore(state => state.deleteTopic);
    const addQuestion = useQuestionStore(state => state.addQuestion);
    const updateQuestion = useQuestionStore(state => state.updateQuestion);
    const deleteQuestion = useQuestionStore(state => state.deleteQuestion);
    const toggleQuestionSolved = useQuestionStore(state => state.toggleQuestionSolved);
    const reorderQuestions = useQuestionStore(state => state.reorderQuestions);

    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: topic.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    const questionCount = topic.questions.length;
    const solvedCount = topic.questions.filter(q => q.isSolved).length;

    const handleUpdateTopic = (topicData) => {
        updateTopic(topic.id, topicData);
        setShowEditTopic(false);
    };

    const handleDeleteTopic = () => {
        deleteTopic(topic.id);
        setDeleteConfirm(null);
    };

    const handleAddQuestion = (questionData) => {
        addQuestion(questionData);
        setShowAddQuestion(false);
    };

    const handleEditQuestion = (questionData) => {
        updateQuestion(editingQuestion._id, questionData);
        setEditingQuestion(null);
    };

    const handleDeleteQuestion = () => {
        deleteQuestion(deleteConfirm._id);
        setDeleteConfirm(null);
    };

    const handleDragEnd = (event) => {
        const { active, over } = event;

        if (over && active.id !== over.id) {
            const oldIndex = topic.questions.findIndex(q => q._id === active.id);
            const newIndex = topic.questions.findIndex(q => q._id === over.id);

            reorderQuestions(topic.id, oldIndex, newIndex);
        }
    };

    return (
        <>
            <div
                ref={setNodeRef}
                style={style}
                className="bg-white rounded-2xl shadow-card hover:shadow-card-hover border border-gray-100 overflow-hidden transition-all duration-200"
            >
                {/* Topic Header */}
                <div className="p-5 bg-gradient-to-br from-primary-50/50 via-white to-white border-b border-primary-100/50">
                    <div className="flex items-center gap-3">
                        {/* Drag Handle */}
                        <button
                            className="text-gray-400 hover:text-primary-600 cursor-grab active:cursor-grabbing touch-none transition-colors"
                            {...attributes}
                            {...listeners}
                        >
                            <GripVertical className="w-5 h-5" />
                        </button>

                        {/* Expand/Collapse */}
                        <button
                            onClick={() => setIsExpanded(!isExpanded)}
                            className="text-primary-600 hover:text-primary-700 hover:bg-primary-100/50 p-1.5 rounded-lg transition-all"
                        >
                            {isExpanded ? (
                                <ChevronDown className="w-5 h-5" />
                            ) : (
                                <ChevronRight className="w-5 h-5" />
                            )}
                        </button>

                        {/* Topic Info */}
                        <div className="flex-1">
                            <h3 className="text-lg font-bold text-gray-900">{topic.name}</h3>
                            <div className="flex items-center gap-3 mt-1.5">
                                <p className="text-sm text-gray-600">
                                    {questionCount} {questionCount === 1 ? 'question' : 'questions'}
                                </p>
                                {solvedCount > 0 && (
                                    <>
                                        <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                                        <span className="text-sm text-emerald-600 font-semibold flex items-center gap-1">
                                            <CheckCircle2 className="w-3.5 h-3.5" />
                                            {solvedCount} solved
                                        </span>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-1.5">
                            <button
                                onClick={() => setShowAddQuestion(true)}
                                className="px-4 py-2 text-sm text-white bg-primary-600 hover:bg-primary-700 rounded-lg transition-all duration-200 flex items-center gap-1.5 font-medium shadow-sm hover:shadow-md"
                                title="Add question"
                            >
                                <Plus className="w-4 h-4" />
                                Add Question
                            </button>
                            <button
                                onClick={() => setShowEditTopic(true)}
                                className="p-2 text-gray-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all"
                                title="Edit topic"
                            >
                                <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => setDeleteConfirm({ type: 'topic' })}
                                className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                title="Delete topic"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Questions List */}
                {isExpanded && (
                    <div className="p-5 space-y-3 bg-gradient-to-br from-gray-50/50 to-white">
                        {questionCount === 0 ? (
                            <p className="text-center text-gray-500 py-12 bg-white/50 rounded-xl border-2 border-dashed border-gray-200">
                                No questions yet. Click "Add Question" to get started.
                            </p>
                        ) : (
                            <SortableContext
                                items={topic.questions.map(q => q._id)}
                                strategy={verticalListSortingStrategy}
                            >
                                {topic.questions.map((question) => (
                                    <QuestionItem
                                        key={question._id}
                                        question={question}
                                        onEdit={setEditingQuestion}
                                        onDelete={(q) => setDeleteConfirm({ type: 'question', ...q })}
                                        onToggleSolved={toggleQuestionSolved}
                                    />
                                ))}
                            </SortableContext>
                        )}
                    </div>
                )}
            </div>

            {/* Modals */}
            <Modal
                isOpen={showEditTopic}
                onClose={() => setShowEditTopic(false)}
                title="Edit Topic"
            >
                <TopicForm
                    initialData={topic}
                    onSubmit={handleUpdateTopic}
                    onCancel={() => setShowEditTopic(false)}
                />
            </Modal>

            <Modal
                isOpen={showAddQuestion}
                onClose={() => setShowAddQuestion(false)}
                title="Add New Question"
            >
                <QuestionForm
                    topics={topics}
                    initialData={{ topic: topic.name }}
                    onSubmit={handleAddQuestion}
                    onCancel={() => setShowAddQuestion(false)}
                />
            </Modal>

            <Modal
                isOpen={Boolean(editingQuestion)}
                onClose={() => setEditingQuestion(null)}
                title="Edit Question"
            >
                <QuestionForm
                    topics={topics}
                    initialData={editingQuestion}
                    onSubmit={handleEditQuestion}
                    onCancel={() => setEditingQuestion(null)}
                />
            </Modal>

            <ConfirmDialog
                isOpen={deleteConfirm?.type === 'topic'}
                onConfirm={handleDeleteTopic}
                onCancel={() => setDeleteConfirm(null)}
                title="Delete Topic"
                message={`Are you sure you want to delete "${topic.name}"? This will also delete all ${questionCount} questions in this topic.`}
            />

            <ConfirmDialog
                isOpen={deleteConfirm?.type === 'question'}
                onConfirm={handleDeleteQuestion}
                onCancel={() => setDeleteConfirm(null)}
                title="Delete Question"
                message={`Are you sure you want to delete "${deleteConfirm?.title}"?`}
            />
        </>
    );
}
