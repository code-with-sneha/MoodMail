import {Input} from '@/components/ui/Input'
import {Button} from '@/components/ui/Button'

type Props ={
    mood: string,
    setMood: (val:string) => void,
    onGenerate: () => void,
    disabled: boolean
}

const MoodInput = ({mood,setMood,onGenerate,disabled}:Props) => {
  return (
    <div className='space-y-4'>
        <Input placeholder='How are you feeling today? (happy, sad, angry...)' 
        value={mood}
        onChange={(e) => setMood(e.target.value)}
        disabled={disabled}  
        />

        <Button className='w-full bg-black text-white hover:bg-gray-800' onClick={onGenerate} disabled={disabled}>
            Generate Email Template
        </Button>
    </div>
  )
}

export default MoodInput