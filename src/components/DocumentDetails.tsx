import React, { useState } from 'react'
import axios from 'axios'

const API_BASE = 'http://localhost:8000/api'

interface Props {
	doc: any
}

const DocumentDetails: React.FC<Props> = ({ doc }) => {
	const [summary, setSummary] = useState<string | null>(null)
	const [answer, setAnswer] = useState<string | null>(null)
	const [question, setQuestion] = useState('')
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState<string | null>(null)

	const generateSummary = async () => {
		setLoading(true)
		setError(null)
		try {
			const res = await axios.post(`${API_BASE}/documents/${doc.id}/summarize`)
			setSummary(res.data.summary || res.data?.data?.summary)
		} catch (err: any) {
			setError('Ошибка при генерации summary')
		} finally {
			setLoading(false)
		}
	}

	const askQuestion = async () => {
		if (!question.trim()) return
		setLoading(true)
		setError(null)
		try {
			const res = await axios.post(`${API_BASE}/documents/${doc.id}/ask`, {
				question,
			})
			setAnswer(res.data.answer || res.data?.data?.answer)
		} catch (err: any) {
			setError('Не удалось получить ответ от AI')
		} finally {
			setLoading(false)
			setQuestion('')
		}
	}

	return (
		<div className='space-y-6'>
			<div>
				<h2 className='text-3xl font-bold text-white-900'>{doc.title}</h2>
				<p className='text-sm text-gray-500 mt-1'>ID: {doc.id}</p>
			</div>

			<div className='prose max-w-none'>
				<h3 className='text-xl font-semibold'>Содержимое:</h3>
				<div className='whitespace-pre-wrap bg-gray-50 p-4 rounded-lg border border-gray-200 text-black'>
					{doc.content}
				</div>
			</div>

			<div className='flex space-x-4'>
				<button
					onClick={generateSummary}
					disabled={loading}
					className='flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 disabled:opacity-50 transition font-medium'
				>
					Сгенерировать summary
				</button>
			</div>

			{summary && (
				<div className='bg-green-50 p-5 rounded-lg border border-green-200'>
					<h3 className='font-semibold text-green-800 mb-2'>
						Summary (3-5 пунктов):
					</h3>
					<div className='whitespace-pre-line text-green-900'>{summary}</div>
				</div>
			)}

			<div className='mt-8'>
				<h3 className='text-xl font-semibold mb-3'>
					Задать вопрос по документу
				</h3>
				<div className='flex flex-col sm:flex-row gap-3'>
					<input
						type='text'
						value={question}
						onChange={e => setQuestion(e.target.value)}
						placeholder='Твой вопрос...'
						className='flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none'
					/>
					<button
						onClick={askQuestion}
						disabled={loading || !question.trim()}
						className='px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition font-medium'
					>
						Спросить AI
					</button>
				</div>
			</div>

			{answer && (
				<div className='bg-blue-50 p-5 rounded-lg border border-blue-200'>
					<h3 className='font-semibold text-blue-800 mb-2'>Ответ AI:</h3>
					<p className='text-blue-900 whitespace-pre-line'>{answer}</p>
				</div>
			)}

			{loading && (
				<p className='text-indigo-600 animate-pulse'>Генерируем...</p>
			)}
			{error && <p className='text-red-600 font-medium'>{error}</p>}
		</div>
	)
}

export default DocumentDetails
