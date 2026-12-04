import { useEffect, useRef } from 'react'
import { QUESTION_CATEGORIES, SCORING_TYPES } from '../data/questionsData'

const fieldClass =
  'h-9 w-full cursor-pointer appearance-none rounded-lg border border-slate-200 bg-slate-50 px-3 pr-8 text-xs font-medium text-slate-800 transition-all focus:border-blue-600 focus:bg-white focus:ring-1 focus:ring-blue-600 focus:outline-none'

function SelectField({ id, label, value, options, onChange, required = false }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-[11px] font-semibold tracking-wider text-slate-700 uppercase"
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          required={required}
          className={fieldClass}
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option === 'Direct Scoring'
                ? 'Direct Scoring (Normal scale 1-5 where 5 = best habit)'
                : option === 'Reverse Scoring'
                  ? 'Reverse Scoring (Inverted scale where 1 = best habit)'
                  : option}
            </option>
          ))}
        </select>
        <span className="material-symbols-outlined pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-[18px] text-slate-400">
          expand_more
        </span>
      </div>
    </div>
  )
}

function ModalHeader({ icon, title, description, onClose }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-blue-700">
          <span className="material-symbols-outlined text-[20px]">{icon}</span>
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-900">{title}</h3>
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

function QuestionForm({
  mode,
  questionId,
  form,
  onFormChange,
  onSubmit,
  onClose,
}) {
  const isAdd = mode === 'add'
  const questionTextRef = useRef(null)

  useEffect(() => {
    if (isAdd) questionTextRef.current?.focus()
  }, [isAdd])

  const updateForm = (field, value) => {
    onFormChange((current) => ({ ...current, [field]: value }))
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-900/60 p-4 backdrop-blur-sm">
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl">
        <ModalHeader
          icon={isAdd ? 'add_circle' : 'edit_note'}
          title={isAdd ? 'Add Question' : 'Edit Question'}
          description={
            isAdd
              ? 'Create a new assessment question and set its category and scoring type.'
              : 'Update the question information and assessment settings.'
          }
          onClose={onClose}
        />
        <form onSubmit={onSubmit} className="space-y-4 p-6">
          <div>
            <label
              htmlFor={`${mode}FieldQid`}
              className="mb-1.5 block text-[11px] font-semibold tracking-wider text-slate-500 uppercase"
            >
              Question ID
            </label>
            <div className="flex items-center gap-2">
              <input
                id={`${mode}FieldQid`}
                type="text"
                value={questionId}
                readOnly
                className="h-9 w-36 cursor-not-allowed rounded-lg border border-slate-200 bg-slate-100 px-3 text-xs font-semibold text-slate-700"
              />
              <span className="flex items-center gap-1 text-xs font-normal text-slate-400">
                <span className="material-symbols-outlined text-[15px]">
                  lock
                </span>
                {isAdd
                  ? 'Auto-generated identifier'
                  : 'Read-only identifier'}
              </span>
            </div>
          </div>

          <div>
            <label
              htmlFor={`${mode}FieldQuestionEn`}
              className="mb-1.5 block text-[11px] font-semibold tracking-wider text-slate-700 uppercase"
            >
              Question Text <span className="text-red-500">*</span>
            </label>
            <textarea
              ref={questionTextRef}
              id={`${mode}FieldQuestionEn`}
              rows={4}
              required
              value={form.en}
              onChange={(event) => updateForm('en', event.target.value)}
              placeholder="Enter full question wording..."
              className="w-full rounded-lg border border-slate-300 bg-white p-3 text-xs leading-relaxed text-slate-800 transition-all placeholder:text-slate-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <SelectField
              id={`${mode}FieldCategory`}
              label="Category"
              value={form.category}
              options={QUESTION_CATEGORIES}
              onChange={(value) => updateForm('category', value)}
              required={isAdd}
            />
            <SelectField
              id={`${mode}FieldScoringType`}
              label="Scoring Type"
              value={form.scoringType}
              options={SCORING_TYPES}
              onChange={(value) => updateForm('scoringType', value)}
              required={isAdd}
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
              className="flex items-center gap-1.5 rounded-lg bg-[#0d1f38] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#1a3254]"
            >
              <span className="material-symbols-outlined text-[16px]">
                {isAdd ? 'add' : 'save'}
              </span>
              {isAdd ? 'Add Question' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

function ConfirmQuestionUpdate({ onCancel, onConfirm }) {
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
      <div className="flex w-full max-w-md flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-2xl">
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
          <span className="material-symbols-outlined text-[22px]">verified</span>
        </div>
        <h3 className="text-base font-bold text-slate-900">
          Confirm Question Update
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-slate-600">
          Please confirm that the updated wording preserves the original
          meaning of this assessment question. This change will be recorded in
          the administrator audit log.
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
            className="rounded-lg bg-[#0d1f38] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#1a3254]"
          >
            Confirm Update
          </button>
        </div>
      </div>
    </div>
  )
}

function QuestionModals({
  modalType,
  questionId,
  addForm,
  editForm,
  onAddFormChange,
  onEditFormChange,
  onClose,
  onAddSubmit,
  onEditSubmit,
  onConfirmUpdate,
}) {
  if (modalType === 'add') {
    return (
      <QuestionForm
        mode="add"
        questionId={questionId}
        form={addForm}
        onFormChange={onAddFormChange}
        onSubmit={onAddSubmit}
        onClose={onClose}
      />
    )
  }
  if (modalType === 'edit') {
    return (
      <QuestionForm
        mode="edit"
        questionId={questionId}
        form={editForm}
        onFormChange={onEditFormChange}
        onSubmit={onEditSubmit}
        onClose={onClose}
      />
    )
  }
  if (modalType === 'confirm') {
    return (
      <ConfirmQuestionUpdate
        onCancel={onClose}
        onConfirm={onConfirmUpdate}
      />
    )
  }
  return null
}

export default QuestionModals
