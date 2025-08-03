import React from 'react'
import {Input} from '@/components/ui/Input'
import {Button} from '@/components/ui/Button'
import { Textarea } from '@/components/ui/Textarea'

type Props = {
  subject: string;
  footer: string;
  onReset: () => void;
}

const MoodOutput = ({subject,footer,onReset}:Props) => {
  return (
    <div className='space-y-4'>
      <div>
        <label className='block font-medium'>Subject:</label>
        <input value={subject} readOnly />
      </div>
       <div>
        <label className='block font-medium'>Footer Signature:</label>
        <Textarea value={footer} className='mt-3' readOnly />

        <Button  className='w-full bg-red-500 mt-4' onClick={onReset}>
          Reset
        </Button>
      </div>
    </div>
  )
}

export default MoodOutput