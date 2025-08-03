import React, { useState } from 'react'
import MoodInput from '../components/ui/MoodInput'
import MoodOutput from '../components/MoodOutput'

const Home = () => {

    const [mood, setMood] = useState('');
    const [subject, setSubject] = useState('');
    const [footer, setFooter] = useState('');
    const [generated, setGenerated] = useState(false);

    const handleGenerate = () => {
        const lowerMood = mood.toLowerCase();
        // console.log('Generating email for mood:', lowerMood);
        if (lowerMood.includes('happy')) {
            setSubject('Feeling Great!');
            setFooter('Keep smiling!');
        } else if (lowerMood.includes('sad')) {
            setSubject('It\'s Okay to Feel Sad');
            setFooter('Take care of yourself.');
        } else if (lowerMood.includes('angry')) {
            setSubject('Let\'s Calm Down');
            setFooter('Breathe and relax.');
        } else {
            setSubject('Mood Not Recognized');
            setFooter('Please try again.');
        }
        setGenerated(true);
    }


   const handleReset = () => {
        setMood('');
        setSubject('');
        setFooter('');
        setGenerated(false);
   }
  return (
    <div className='max-w-xl mx-auto mt-20 p-6 rounded-lg shadow-sm bg-white space-y-6'>
        <h2 className='text-2xl font-bold text-gray-800'>MoodMail Generator</h2>

       { !generated ? (
         <MoodInput mood={mood} setMood={setMood}
         onGenerate={handleGenerate}
        disabled={generated} />)
        : (
            <MoodOutput subject={subject} footer={footer} onReset={handleReset}/>
        )}

        
    </div>
  )
}

export default Home