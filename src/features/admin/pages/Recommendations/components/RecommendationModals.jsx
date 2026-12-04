import { useEffect, useRef } from 'react'
import { QUESTION_CATEGORIES } from '../../Questions/data/questionsData'

function ModalHeader({ icon, title, titleId, description, onClose }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-blue-700">
          <span className="material-symbols-outlined text-[20px]">{icon}</span>
        </div>
        <div>
          <h3 id={titleId} className="text-base font-bold text-slate-900">
            {title}
          </h3>
          <span className="text-xs text-slate-500">{description}</span>
        </div>
      </div>
      <button
        type="button"
        aria-label={`Close ${title} dialog`}
        onClick={onClose}
        className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
      >
        <span className="material-symbols-outlined text-[20px]">close</span>
      </button>
    </div>
  )
}

function ModalOverlay({ children }) {
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-900/60 p-4 backdrop-blur-sm">
      {children}
    </div>
  )
}

function QuestionSelect({
  id,
  value,
  questions,
  onChange,
  selectRef,
  placeholder = false,
}) {
  return (
    <div className="relative">
      <select
        ref={selectRef}
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required
        className="h-9 w-full cursor-pointer appearance-none rounded-lg border border-slate-200 bg-slate-50 pr-8 pl-3 text-xs font-medium text-slate-800 transition-all focus:border-blue-600 focus:bg-white focus:ring-1 focus:ring-blue-600 focus:outline-none"
      >
        {placeholder && (
          <option value="" disabled>
            Select assessment question...
          </option>
        )}
        {QUESTION_CATEGORIES.map((category) => {
          const categoryQuestions = questions.filter(
            (question) => question.category === category,
          )
          return (
            <optgroup key={category} label={category}>
              {categoryQuestions.map((question) => (
                <option key={question.id} value={question.id}>
                  {question.id} — {question.en}
                </option>
              ))}
            </optgroup>
          )
        })}
      </select>
      <span className="material-symbols-outlined pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-[18px] text-slate-400">
        expand_more
      </span>
    </div>
  )
}

function LinkedQuestionFeedback({
  question,
  existingRecommendations,
  excludeRecommendationId,
}) {
  if (!question) return null

  const existing = existingRecommendations
    .filter(
      (recommendation) =>
        recommendation.questionId === question.id &&
        recommendation.id !== excludeRecommendationId,
    )
    .map((recommendation) => recommendation.id)

  return (
    <>
      <div className="mt-2 rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs leading-relaxed text-slate-600">
        {question.en}
      </div>
      {existing.length > 0 && (
        <div className="mt-2 rounded-lg border border-amber-200/80 bg-amber-50/70 p-2.5 text-xs leading-relaxed text-amber-800">
          {question.id} already has a specific recommendation (
          {existing.join(', ')}). Adding another one may be ambiguous — consider
          editing the existing recommendation instead.
        </div>
      )}
    </>
  )
}

function FieldLabel({ htmlFor, children, muted = false }) {
  return (
    <label
      htmlFor={htmlFor}
      className={`mb-1.5 block text-[11px] font-semibold tracking-wider uppercase ${
        muted ? 'text-slate-500' : 'text-slate-700'
      }`}
    >
      {children}
    </label>
  )
}

function ReadOnlyField({ id, label, value, placeholder }) {
  return (
    <div>
      <FieldLabel htmlFor={id} muted>
        {label}
      </FieldLabel>
      <div className="relative">
        <input
          id={id}
          type="text"
          value={value}
          readOnly
          placeholder={placeholder}
          className="h-9 w-full cursor-not-allowed rounded-lg border border-slate-200 bg-slate-100 px-3 pr-9 text-xs font-medium text-slate-600 placeholder:text-slate-400 focus:outline-none"
        />
        <span className="material-symbols-outlined pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-[15px] text-slate-400">
          lock
        </span>
      </div>
    </div>
  )
}

function AddRecommendationModal({
  recommendationId,
  form,
  onFormChange,
  questions,
  questionsById,
  recommendations,
  onSubmit,
  onClose,
}) {
  const questionRef = useRef(null)
  const selectedQuestion = questionsById[form.questionId]

  useEffect(() => {
    questionRef.current?.focus()
  }, [])

  const updateForm = (field, value) => {
    onFormChange((current) => ({ ...current, [field]: value }))
  }

  return (
    <ModalOverlay>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-recommendation-title"
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl"
      >
        <ModalHeader
          icon="add_task"
          title="Add Recommendation"
          titleId="add-recommendation-title"
          description="Link new guidance to a specific assessment question"
          onClose={onClose}
        />
        <form onSubmit={onSubmit} className="space-y-4 p-6">
          <div>
            <FieldLabel htmlFor="addRecommendationId" muted>
              Recommendation ID
            </FieldLabel>
            <div className="flex items-center gap-2">
              <input
                id="addRecommendationId"
                type="text"
                value={recommendationId}
                readOnly
                className="h-9 w-36 cursor-not-allowed rounded-lg border border-slate-200 bg-slate-100 px-3 text-xs font-semibold text-slate-700"
              />
              <span className="flex items-center gap-1 text-xs font-normal text-slate-400">
                <span className="material-symbols-outlined text-[15px]">
                  lock
                </span>
                Auto-generated identifier
              </span>
            </div>
          </div>

          <div>
            <FieldLabel htmlFor="addRecommendationQuestion">
              Linked Question (Question ID){' '}
              <span className="text-red-500">*</span>
            </FieldLabel>
            <QuestionSelect
              id="addRecommendationQuestion"
              value={form.questionId}
              questions={questions}
              selectRef={questionRef}
              placeholder
              onChange={(value) => updateForm('questionId', value)}
            />
            <p className="mt-1.5 text-[11px] text-slate-400">
              This recommendation will be shown when the user's answer to the
              selected question indicates a weak security habit.
            </p>
            <LinkedQuestionFeedback
              question={selectedQuestion}
              existingRecommendations={recommendations}
            />
          </div>

          <ReadOnlyField
            id="addRecommendationCategory"
            label="Category"
            value={selectedQuestion?.category ?? ''}
            placeholder="Auto-filled from the selected question"
          />

          <div>
            <FieldLabel htmlFor="addRecommendationTitle">
              Recommendation Title <span className="text-red-500">*</span>
            </FieldLabel>
            <input
              id="addRecommendationTitle"
              type="text"
              required
              value={form.title}
              onChange={(event) => updateForm('title', event.target.value)}
              placeholder="e.g., Enable MFA on Important Accounts"
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs text-slate-800 transition-all placeholder:text-slate-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <FieldLabel htmlFor="addRecommendationContent">
              Recommendation Description{' '}
              <span className="text-red-500">*</span>
            </FieldLabel>
            <textarea
              id="addRecommendationContent"
              rows={4}
              required
              value={form.content}
              onChange={(event) => updateForm('content', event.target.value)}
              placeholder="Specific recommendation shown to the user for this question..."
              className="w-full rounded-lg border border-slate-300 bg-white p-3 text-xs leading-relaxed text-slate-800 transition-all placeholder:text-slate-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 rounded-lg bg-[#0d1f38] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#1a3254]"
            >
              <span className="material-symbols-outlined text-[16px]">add</span>
              Save Recommendation
            </button>
          </div>
        </form>
      </div>
    </ModalOverlay>
  )
}

function ViewRecommendationModal({ recommendation, question, onEdit, onClose }) {
  if (!recommendation) return null

  return (
    <ModalOverlay>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="view-recommendation-title"
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-blue-700">
              <span className="material-symbols-outlined text-[20px]">
                verified
              </span>
            </div>
            <div>
              <h3
                id="view-recommendation-title"
                className="text-base font-bold text-slate-900"
              >
                Recommendation Details — {recommendation.id}
              </h3>
              <span className="text-xs text-slate-500">
                Specific Recommendation
              </span>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close recommendation details"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="space-y-4 p-6">
          <div>
            <span className="mb-1.5 block text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              Linked Assessment Question
            </span>
            <div className="flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
              <span className="inline-flex flex-shrink-0 items-center rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                {recommendation.questionId}
              </span>
              <span className="text-xs leading-relaxed text-slate-700">
                {question?.en ?? 'Question not found in catalog.'}
              </span>
            </div>
          </div>
          <div>
            <span className="mb-1.5 block text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              Category
            </span>
            <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
              {recommendation.category}
            </span>
          </div>
          <div>
            <span className="mb-1.5 block text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              Recommendation Title
            </span>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm font-semibold text-slate-900">
              {recommendation.title}
            </div>
          </div>
          <div>
            <span className="mb-1.5 block text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              Recommendation Description
            </span>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
              {recommendation.content}
            </div>
          </div>
          <div className="flex items-center justify-between pt-2 text-xs text-slate-500">
            <span>
              Last Updated:{' '}
              <strong className="font-medium text-slate-700">
                {recommendation.lastUpdated}
              </strong>
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
              <span className="material-symbols-outlined text-[14px]">link</span>
              Linked via question_id
            </span>
          </div>
        </div>

        <div className="flex justify-end gap-2.5 border-t border-slate-100 bg-slate-50 px-6 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            Close
          </button>
          <button
            type="button"
            onClick={onEdit}
            className="flex items-center gap-1.5 rounded-lg bg-[#0d1f38] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#1a3254]"
          >
            <span className="material-symbols-outlined text-[16px]">edit</span>
            <span>Edit Recommendation</span>
          </button>
        </div>
      </div>
    </ModalOverlay>
  )
}

function EditRecommendationModal({
  recommendation,
  form,
  onFormChange,
  questions,
  questionsById,
  recommendations,
  onSubmit,
  onClose,
}) {
  const selectedQuestion = questionsById[form.questionId]
  if (!recommendation) return null

  const updateForm = (field, value) => {
    onFormChange((current) => ({ ...current, [field]: value }))
  }

  return (
    <ModalOverlay>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-recommendation-title"
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl"
      >
        <ModalHeader
          icon="edit_note"
          title={`Edit Recommendation — ${recommendation.id}`}
          titleId="edit-recommendation-title"
          description="Update recommendation guidance and its linked question"
          onClose={onClose}
        />
        <div className="mx-6 mt-4 flex items-start gap-2.5 rounded-lg border border-amber-200/80 bg-amber-50/70 p-3.5">
          <span className="material-symbols-outlined mt-0.5 flex-shrink-0 text-[18px] text-amber-600">
            info
          </span>
          <div>
            <span className="block text-xs font-bold text-amber-900">
              Recommendation Guidelines
            </span>
            <p className="mt-0.5 text-xs leading-normal text-amber-800">
              Updates must remain relevant to the linked question. Changes will
              not affect assessment scores or scoring rules.
            </p>
          </div>
        </div>
        <form onSubmit={onSubmit} className="space-y-4 p-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <ReadOnlyField
              id="editRecommendationId"
              label="Recommendation ID"
              value={recommendation.id}
            />
            <ReadOnlyField
              id="editRecommendationCategory"
              label="Category"
              value={selectedQuestion?.category ?? recommendation.category}
            />
          </div>

          <div>
            <FieldLabel htmlFor="editRecommendationQuestion">
              Linked Question (Question ID){' '}
              <span className="text-red-500">*</span>
            </FieldLabel>
            <QuestionSelect
              id="editRecommendationQuestion"
              value={form.questionId}
              questions={questions}
              onChange={(value) => updateForm('questionId', value)}
            />
            <LinkedQuestionFeedback
              question={selectedQuestion}
              existingRecommendations={recommendations}
              excludeRecommendationId={recommendation.id}
            />
          </div>

          <div>
            <FieldLabel htmlFor="editRecommendationTitle">
              Recommendation Title <span className="text-red-500">*</span>
            </FieldLabel>
            <input
              id="editRecommendationTitle"
              type="text"
              required
              value={form.title}
              onChange={(event) => updateForm('title', event.target.value)}
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs text-slate-800 transition-all placeholder:text-slate-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <FieldLabel htmlFor="editRecommendationContent">
              Recommendation Description{' '}
              <span className="text-red-500">*</span>
            </FieldLabel>
            <textarea
              id="editRecommendationContent"
              required
              rows={4}
              value={form.content}
              onChange={(event) => updateForm('content', event.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white p-3 text-xs leading-relaxed text-slate-800 transition-all focus:border-blue-600 focus:ring-1 focus:ring-blue-600 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 rounded-lg bg-[#0d1f38] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#1a3254]"
            >
              <span className="material-symbols-outlined text-[16px]">save</span>
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </ModalOverlay>
  )
}

function ConfirmUpdateModal({ onCancel, onConfirm }) {
  return (
    <ModalOverlay>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-recommendation-update-title"
        className="flex w-full max-w-md flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-2xl"
      >
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
          <span className="material-symbols-outlined text-[22px]">verified</span>
        </div>
        <h3
          id="confirm-recommendation-update-title"
          className="text-base font-bold text-slate-900"
        >
          Confirm Recommendation Update
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-slate-600">
          The updated recommendation content will be used when generating future
          assessment recommendations. This change will be recorded in the
          administrator audit log.
        </p>
        <div className="mt-5 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg bg-[#0d1f38] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1a3254]"
          >
            Confirm Update
          </button>
        </div>
      </div>
    </ModalOverlay>
  )
}

function DeleteRecommendationModal({ recommendation, onCancel, onConfirm }) {
  if (!recommendation) return null

  return (
    <ModalOverlay>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-recommendation-title"
        className="flex w-full max-w-md flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-2xl"
      >
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-700">
          <span className="material-symbols-outlined text-[22px]">delete</span>
        </div>
        <h3
          id="delete-recommendation-title"
          className="text-base font-bold text-slate-900"
        >
          Delete Recommendation
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-slate-600">
          Are you sure you want to remove this recommendation from active use?
          Previously generated assessment results and user records will remain
          unchanged.
        </p>
        <div className="mt-3 flex min-w-0 items-center gap-2 rounded-lg border border-slate-100 bg-slate-50 p-3 text-xs font-medium text-slate-800">
          <span className="flex-shrink-0 font-bold text-[#0d1f38]">
            {recommendation.id}
          </span>
          <span className="text-slate-400">•</span>
          <span className="truncate">{recommendation.title}</span>
        </div>
        <div className="mt-5 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>
    </ModalOverlay>
  )
}

function RecommendationModals({
  modalType,
  recommendation,
  pendingDeleteRecommendation,
  recommendationId,
  addForm,
  editForm,
  onAddFormChange,
  onEditFormChange,
  questions,
  questionsById,
  recommendations,
  onClose,
  onAddSubmit,
  onViewEdit,
  onEditSubmit,
  onConfirmUpdate,
  onCancelUpdate,
  onConfirmDelete,
  onCancelDelete,
}) {
  if (modalType === 'add') {
    return (
      <AddRecommendationModal
        recommendationId={recommendationId}
        form={addForm}
        onFormChange={onAddFormChange}
        questions={questions}
        questionsById={questionsById}
        recommendations={recommendations}
        onSubmit={onAddSubmit}
        onClose={onClose}
      />
    )
  }

  if (modalType === 'view') {
    return (
      <ViewRecommendationModal
        recommendation={recommendation}
        question={questionsById[recommendation?.questionId]}
        onEdit={onViewEdit}
        onClose={onClose}
      />
    )
  }

  if (modalType === 'edit') {
    return (
      <EditRecommendationModal
        recommendation={recommendation}
        form={editForm}
        onFormChange={onEditFormChange}
        questions={questions}
        questionsById={questionsById}
        recommendations={recommendations}
        onSubmit={onEditSubmit}
        onClose={onClose}
      />
    )
  }

  if (modalType === 'confirm') {
    return (
      <ConfirmUpdateModal
        onCancel={onCancelUpdate}
        onConfirm={onConfirmUpdate}
      />
    )
  }

  if (modalType === 'delete') {
    return (
      <DeleteRecommendationModal
        recommendation={pendingDeleteRecommendation}
        onCancel={onCancelDelete}
        onConfirm={onConfirmDelete}
      />
    )
  }

  return null
}

export default RecommendationModals
