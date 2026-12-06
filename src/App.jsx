import { useEffect, useState } from 'react'
import Feedback from './component/Feedback'

const App = () => {
  const [data, setData] = useState(() => JSON.parse(localStorage.getItem('info')) || []
  )

  useEffect(() => {
    localStorage.setItem('info', JSON.stringify(data))
  }, [data])

  const addFeedback = (info) => {
    setData([...data, { ...info, id: Date.now() }])
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-red-100">
      <Feedback addFeedback={addFeedback} data={data} />
    </div>
  )
}

export default App
