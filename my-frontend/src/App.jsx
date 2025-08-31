import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [status, setStatus] = useState('')
  const [recordCount, setRecordCount] = useState([])

  useEffect(() => {
    fetchData()
  },[])

  const fetchData = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/data')
      const result = await response.json()
      setRecordCount(result)  // loading data from backend if persistence exists upon initial site render
      console.log('Data received:', result)

    } catch (e) {
      console.error('Error:', e)
      setStatus("Error: Can't fetch data from server")
    }
  }

  const sendCount = async () => {
    if (typeof count !== 'number') return
    
    try {
      const response = await fetch('http://localhost:8000/api/passenger', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ count: count })
      })

      const result = await response.json()

      if (result.success) {
        setStatus(`Passenger count recorded: ${result.received}`)
        setRecordCount(recordCount => [...recordCount, {id: result.id, count: result.received}])
        setCount(0)
      }
    } catch (e) {
      console.error('Error', e)
      setStatus("Error: can't record count!")
    }
    console.log(`Passenger count sent: ${count}`)
  }
  console.log(recordCount)

  return (
    <>
      <div>
        <h1>Passenger Counter App</h1>
        <h2>Previous Passenger Counts:</h2>
        {recordCount.length > 0 ? (
          <ul>
            {recordCount.map((item) => (
              <li key={item.id}>{item.count}</li>
            ))}
          </ul>
        ) : (
          <p>Loading...</p>
        )}
      </div>
      <h2>Record Passenger Count</h2>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <button   onClick={() => setCount((count) => count + 1)}
                  style={{ marginTop: '10px', marginRight: '10px'}}>
          Count Passengers
        </button>
        <p>{count} passengers</p>
      </div>
      <div>
        <button   onClick={sendCount}
                  style={{ marginTop: '20px' }}>Record Passenger Count</button>
      </div>
      {status !== '' && (
        <div style={{ color: 'lightgreen', padding: '10px' }}>{status}</div>
      )}
    </>
  )
}

export default App
