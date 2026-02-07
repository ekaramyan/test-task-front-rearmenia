import React from 'react'

interface Document {
	id: number
	title: string
	content?: string;
}

interface Props {
	documents: Document[]
	onSelect: (id: number) => void
	selectedId?: number
}

const DocumentList: React.FC<Props> = ({ documents, onSelect, selectedId }) => {
	if (documents.length === 0) {
		return (
			<p className='text-gray-500 text-center py-8'>
				Документов пока нет. Создай первый!
			</p>
		)
	}

	return (
		<div className='space-y-3 max-h-[60vh] overflow-y-auto pr-2'>
			{documents.map(doc => (
				<div
					key={doc.id}
					onClick={() => onSelect(doc.id)}
					className={`p-4 border rounded-lg cursor-pointer transition-all hover:shadow-md hover:border-indigo-300 ${
						selectedId === doc.id
							? 'bg-indigo-50 border-indigo-500 shadow-sm'
							: 'bg-white border-gray-200'
					}`}
				>
					<h3 className='font-medium text-gray-900 truncate'>{doc.title}</h3>
					<p className='text-sm text-gray-500 mt-1'>ID: {doc.id}</p>
				</div>
			))}
		</div>
	)
}

export default DocumentList
