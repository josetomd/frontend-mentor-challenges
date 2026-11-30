import thankYouIMG from '../../images/illustration-thank-you.svg'

export default function Feedback({rating} : {rating: number}) {
    return (
        <div className="bg-gray-900 p-5 flex flex-col gap-6 rounded-xl py-8 items-center">
            <img src={thankYouIMG} />
            <h3 className='text-orange-500 bg-gray-700 p-2 rounded-full text-xs'>You selected {rating} out of 5</h3>

            <h2 className='text-white font-bold tracking-wide text-xl'>Thank you!</h2>
            <p className='text-gray-400 text-center'>We appreciate you taking the time to give a rating. If you ever need more support, don't hesitate to get in touch!</p>
        </div>
    )
}