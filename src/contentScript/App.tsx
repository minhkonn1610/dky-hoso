import React from 'react'
import { Button } from './components/Button'
import { startWorkflow } from './services/workflow'

export default function App() {
  return (
    <div
      style={{ zIndex: 9999999 }}
      className={`px-4 py-4 border border-black/40 rounded-md bg-white shadow-2xl fixed bottom-4 right-4`}
    >
      <Button
        className=""
        title=" Start Workflow"
        onClick={async () => {
          startWorkflow()
        }}
      >
        Start Workflow
      </Button>
    </div>
  )
}
