import plusIcon from '../../assets/images/icon-plus.svg'
import minusIcon from '../../assets/images/icon-minus.svg'
import { useState } from 'react';

type Props = {
    title: string;
    description: string;
}

export default function FAQOption({title, description}: Props) {
    const [isOpen, setOpen] = useState<boolean>(false)

    function toggleOpen() {
        setOpen(!isOpen)
    }

    return <div className='flex flex-col gap-2 justify-end items-start'>
        <div className='flex flex-row justify-between w-full items-start gap-2'>
            <h3 
                className='font-bold cursor-pointer active:text-purple-800'
                onClick={toggleOpen}
            >{title}</h3>
            
            <img 
                src={isOpen ? minusIcon : plusIcon} className='cursor-pointer'
                onClick={toggleOpen}
            />
            
        </div>

        { isOpen && <p className='text-sm text-gray-400'>{description}</p> }
    </div>
}