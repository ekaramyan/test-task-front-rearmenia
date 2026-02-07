import React, { useState } from 'react'

interface Props {
	onCreate: (title: string, content: string) => void
}

const DocumentCreate: React.FC<Props> = ({ onCreate }) => {
	const [title, setTitle] = useState('')
	const [content, setContent] = useState('')

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		if (!title.trim() || !content.trim()) return
		onCreate(title, content)
		setTitle('')
		setContent('')
	}

	return (
		<form onSubmit={handleSubmit} className='space-y-4'>
			<div>
				<label className='block text-sm font-medium text-gray-700 mb-1'>
					Заголовок
				</label>
				<input
					type='text'
					value={title}
					onChange={e => setTitle(e.target.value)}
					className='w-full px-4 py-3 bg-muted border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-ring outline-none transition placeholder:text-muted-foreground'
					placeholder='Введи название документа...'
					required
				/>
			</div>

			<div>
				<label className='block text-sm font-medium text-gray-700 mb-1'>
					Содержимое
				</label>
				<textarea
					value={content}
					onChange={e => setContent(e.target.value)}
					rows={6}
					className='w-full px-4 py-3 bg-muted border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-ring outline-none transition min-h-[160px] resize-y placeholder:text-muted-foreground'
					placeholder='Вставь текст сюда...'
					required
				/>
			</div>

			<button
				type='submit'
				className='w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 transition disabled:opacity-50'
			>
				Создать документ
			</button>
		</form>
	)
}

export default DocumentCreate
