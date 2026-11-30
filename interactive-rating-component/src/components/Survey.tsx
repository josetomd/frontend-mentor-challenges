import { useState } from 'react';
import starIcon from '../../images/icon-star.svg'

export default function Survey({onSubmit}: {onSubmit: (rating: number) => void}) {

    const scores = [1, 2, 3, 4, 5];
    const [selectedScore, setSelectedScore] = useState<number | null>(null);

    return <div className="bg-gray-900 p-5 flex flex-col gap-6 rounded-xl py-8">
        <button type='button' className='bg-gray-700 self-start p-3 rounded-full'>
            <img src={starIcon} />
        </button>
        <h2 className='text-white font-semibold'>How did we do?</h2>

        <p className='text-gray-500 text-xs' >Please let us know how we did with your support request. All feedback is appreciated to help us improve our offering!</p>

        <div className='flex  justify-between'>
            {scores.map((score) => {
                let isSelected = score === selectedScore
                return <span 
                    onClick={() => {setSelectedScore(score)}}
                    className={`text-xs px-4 py-2 rounded-full cursor-pointer ${isSelected ? 'bg-white text-black' : 'text-gray-500 bg-gray-700'} hover:bg-orange-500 hover:text-black`}>{score}</span>
            })}
        </div>

        <button type='button' onClick={() => {
                if (selectedScore != null) {
                    onSubmit(selectedScore)
                }
            }} className='bg-orange-500 p-2 rounded-full font-bold tracking-widest active:bg-white cursor-pointer'>
            SUBMIT
        </button>
     </div>
}