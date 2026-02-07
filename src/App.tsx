import React, { useState, useEffect } from 'react'
import axios from 'axios'
import DocumentCreate from './components/DocumentCreate'
import DocumentList from './components/DocumentList'
import DocumentDetails from './components/DocumentDetails'

const API_BASE = 'http://localhost:8000/api'

const App = () => {
	const [documents, setDocuments] = useState<any[]>([])
	const [selectedDoc, setSelectedDoc] = useState<any | null>(null)
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState<string | null>(null)

	const fetchDocuments = async () => {
		setLoading(true)
		setError(null)
		try {
			const res = await axios.get(`${API_BASE}/documents/`)
			setDocuments(res.data?.data || [])
		} catch (err: any) {
			setError(
				err.response?.data?.detail ||
					'Ошибка загрузки документов, надо фиксить, тигр',
			)
		} finally {
			setLoading(false)
		}
	}

	const createDocument = async (title: string, content: string) => {
		setLoading(true)
		setError(null)
		try {
			await axios.post(`${API_BASE}/documents/`, { title, content })
			fetchDocuments()
		} catch (err: any) {
			setError(err.response?.data?.detail || 'Не удалось создать документ')
		} finally {
			setLoading(false)
		}
	}

	const selectDocument = async (id: number) => {
		setLoading(true)
		setError(null)
		try {
			const res = await axios.get(`${API_BASE}/documents/${id}`)
			setSelectedDoc(res.data)
		} catch (err: any) {
			setError('Документ не найден или ошибка сервера')
		} finally {
			setLoading(false)
		}
	}

	useEffect(() => {
		fetchDocuments()
	}, [])

	return (
		<div className='min-h-screen bg-background text-foreground antialiased'>
			<div className='container mx-auto px-4 py-8 max-w-7xl'>
				<h1 className='text-4xl md:text-5xl font-bold text-center mb-10 tracking-tight'>
					AI Knowledge Base
				</h1>

				<div className='grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8'>
					{/* Левая панель */}
					<div className='lg:col-span-4 space-y-6'>
						{/* Создание документа */}
						<div className='bg-card rounded-2xl shadow-xl border border-border p-6'>
							<h2 className='text-2xl font-semibold mb-5'>Новый документ</h2>
							<DocumentCreate onCreate={createDocument} />
						</div>

						{/* Список документов */}
						<div className='bg-card rounded-2xl shadow-xl border border-border p-6'>
							<div className='flex items-center justify-between mb-5'>
								<h2 className='text-2xl font-semibold'>Документы</h2>
								<button
									onClick={fetchDocuments}
									disabled={loading}
									className='px-5 py-2.5 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition disabled:opacity-60 font-medium shadow-sm'
								>
									Обновить
								</button>
							</div>

							{loading && documents.length === 0 ? (
								<div className='flex justify-center py-12'>
									<div className='animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent'></div>
								</div>
							) : (
								<DocumentList
									documents={documents}
									onSelect={selectDocument}
									selectedId={selectedDoc?.id}
								/>
							)}
						</div>
					</div>

					{/* Правая панель — детали */}
					<div className='lg:col-span-8'>
						{selectedDoc ? (
							<div className='bg-card rounded-2xl shadow-xl border border-border p-6 md:p-8'>
								<DocumentDetails doc={selectedDoc.data} />
							</div>
						) : (
							<div className='bg-card rounded-2xl shadow-xl border border-border p-10 md:p-16 text-center text-muted-foreground'>
								<div className='text-2xl font-medium mb-4'>
									Выбери документ слева
								</div>
								<p>чтоб задать вопрос AI и получить summary</p>
							</div>
						)}
					</div>
				</div>

				{/* Оверлей лоадинга */}
				{loading && (
					<div className='fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50'>
						<div className='bg-card p-8 rounded-2xl shadow-2xl flex items-center gap-4'>
							<div className='animate-spin rounded-full h-10 w-10 border-4 border-primary border-t-transparent'></div>
							<span className='text-lg font-medium'>Минутку, хоуми...</span>
						</div>
					</div>
				)}

				{/* Тост ошибки */}
				{error && (
					<div className='fixed bottom-6 right-6 bg-destructive text-destructive-foreground px-6 py-4 rounded-xl shadow-2xl max-w-md flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5'>
						<span>{error}</span>
						<button
							onClick={() => setError(null)}
							className='ml-2 text-lg font-bold hover:opacity-80'
						>
							×
						</button>
					</div>
				)}
			</div>
		</div>
	)
}

export default App
