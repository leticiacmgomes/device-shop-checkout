import { Header } from './components/header/Header'
import { Summary } from './components/summary/Summary'
import { Form } from './components/form/Form'
import { AppWrapper } from './App.styles'

export const App = () => {
  return (
    <AppWrapper>
      <Header />
      <Summary />
      <Form />
    </AppWrapper>
  )
}
