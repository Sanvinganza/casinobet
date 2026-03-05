import { Layout } from './components/Layout'
import { Login } from './components/login';
import { FormProvider } from './context/FormContext';
import { Advertising } from './ui/Advertising';

function App() {
  return (
    <FormProvider>
      <Layout>
        <Advertising />
        <Login />
      </Layout>
    </FormProvider>
  )
}

export default App;
