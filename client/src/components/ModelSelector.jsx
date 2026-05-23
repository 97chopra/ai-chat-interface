function ModelSelector({ selectedModel, onModelChange }) {
  const models = [
  { id: 'llama-3.3-70b-versatile', name: 'Llama 3.3 70B ⚡', description: 'Fast & powerful' },
  { id: 'llama-3.1-8b-instant', name: 'Llama 3.1 8B 🚀', description: 'Fastest' },
  { id: 'mixtral-8x7b-32768', name: 'Mixtral 8x7B 🧠', description: 'Most context' },
]
  return (
    <div className="flex items-center gap-2">
      <span className="text-gray-400 text-xs">Model:</span>
      <select
        value={selectedModel}
        onChange={(e) => onModelChange(e.target.value)}
        className="bg-gray-800 text-white text-xs rounded-lg px-2 py-1 border border-gray-700 focus:border-blue-500 outline-none cursor-pointer"
      >
        {models.map((model) => (
          <option key={model.id} value={model.id}>
            {model.name} — {model.description}
          </option>
        ))}
      </select>
    </div>
  )
}

export default ModelSelector