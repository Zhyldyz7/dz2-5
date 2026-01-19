import { useState } from 'react'
import { UserList } from './components/UserList/UserList.jsx'
import './App.css'

function App() {
  const [disable, setDisable] = useState(false)

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Карточки пользователей</h1>
        <button type="button" className="app__btn" onClick={() => setDisable((v) => !v)}>
          {disable ? 'Включить список' : 'Отключить список'}
        </button>
      </header>

      <UserList disable={disable} />
    </div>
  )
}

export default App
