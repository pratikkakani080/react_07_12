import './App.css'
import Button from './component/button'
import Home from './modules/home'
import Register from './modules/register'
import { TEST } from './utils'

function App() {
  console.log(TEST)
  const varr = 'sdfdfgff'
  return (
    <>
      <Home prop1={varr} isTrue={false} hobby={['reading']} />
      <Button buttonText={'From app'} buttonColor={'pink'} />
      <Register />
    </>
  )
}

export default App
