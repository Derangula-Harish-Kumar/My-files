import { createRoot } from 'react-dom/client'
import './index.css'

import { SimpleForm } from './Simple-form.jsx'
import { MultiInputForm } from './Multi-Input-Form.jsx'
import UniversinalForm from './UniversinalForm.jsx'
import ValidationForm from './ValidationForm.jsx'
import ReactHookForm from './ReactHookForm.jsx'

createRoot(document.getElementById('root')).render(
  // <SimpleForm />
  // <MultiInputForm />
  // <UniversinalForm />
  // <ValidationForm />
  <ReactHookForm />

)
