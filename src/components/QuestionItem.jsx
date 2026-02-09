import { ExternalLink, Edit2, Trash2, CheckCircle2, Circle, GripVertical } from 'lucide-react';
import { getDifficultyColor, getPlatformLabel } from '../utils/dataHelpers';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

export default function QuestionItem({ question, onEdit, onDelete, onToggleSolved }) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: question._id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    const difficultyClass = getDifficultyColor(question.questionId?.difficulty);
    const platformLabel = getPlatformLabel(question.questionId?.platform);

    return (
        <div
            ref={setNodeRef}
            style={style}
            className="group bg-white border border-gray-100 rounded-xl p-4 hover:shadow-soft hover:border-primary-200 transition-all duration-200"
        >
            <div className="flex items-start gap-3">
                {/* Drag Handle */}
                <button
                    className="mt-1 text-gray-300 hover:text-primary-600 cursor-grab active:cursor-grabbing touch-none transition-colors"
                    {...attributes}
                    {...listeners}
                >
                    <GripVertical className="w-4 h-4" />
                </button>

                {/* Solved Checkbox */}
                <button
                    onClick={() => onToggleSolved(question._id)}
                    className="mt-1 text-gray-300 hover:text-primary-600 transition-all hover:scale-110"
                    title={question.isSolved ? 'Mark as unsolved' : 'Mark as solved'}
                >
                    {question.isSolved ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    ) : (
                        <Circle className="w-5 h-5" />
                    )}
                </button>

                {/* Question Content */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                            <h4 className={`font-semibold text-gray-900 ${question.isSolved ? 'line-through text-gray-400' : ''}`}>
                                {question.title}
                            </h4>
                            <div className="flex items-center gap-2 mt-2 flex-wrap">
                                <span className={`inline-block px-2.5 py-1 text-xs font-semibold rounded-lg ${difficultyClass}`}>
                                    {question.questionId?.difficulty || 'Medium'}
                                </span>
                                <span className="text-xs text-gray-600 px-2.5 py-1 bg-gray-100 rounded-lg font-medium">
                                    {platformLabel}
                                </span>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            {question.questionId?.problemUrl && (
                                <a
                                    href={question.questionId.problemUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all"
                                    title="Open problem"
                                >
                                    <ExternalLink className="w-4 h-4" />
                                </a>
                            )}
                            {question.resource && (
                                <a
                                    href={question.resource}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 text-gray-400 hover:text-accent-600 hover:bg-accent-50 rounded-lg transition-all"
                                    title="View resource"
                                >
                                    <ExternalLink className="w-4 h-4" />
                                </a>
                            )}
                            <button
                                onClick={() => onEdit(question)}
                                className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all"
                                title="Edit question"
                            >
                                <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => onDelete(question)}
                                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                title="Delete question"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
