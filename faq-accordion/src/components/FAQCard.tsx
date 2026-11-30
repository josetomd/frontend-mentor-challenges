import starIcon from '../../assets/images/icon-star.svg'
import FAQOption from './FAQOption'

export default function FAQCard() {
    return <div className='gap-5 rounded-xl m-6 p-5 max-w-90 absolute self-center border bg-white flex flex-col'>
        <div className='flex items-center gap-3 '>
            <img src={starIcon} className='size-5' />
            <h1 className='font-extrabold text-3xl'>FAQs</h1>
        </div>
        <div className='flex flex-col gap-5'>
            <FAQOption 
                title="What is the frontend Mentor, and how will it help me?"
                description="Front end Mentor offers realistic coding challenges to help developers improve their frontend coding skills with projects in HTML, CSS and JavaScript. It\'s suitable for all levels and ideal for portfolio building"
            />
            <FAQOption 
                title="Is Frontend Mentor free?"
                description="Yes, Frontend Mentor offers both free and premium coding challenges, with the free option providing access to a range of projects suitable for all skill levels"
            />
            <FAQOption 
                title=" Can I use Frontend Mentor projects in my portfolio?"
                description="Yes, you can use projects completed on Frontend Mentor in your portfolio. It's an excellent way to showcase your skills to potential employers!"
            />
            <FAQOption 
                title="How can I get help if I'm stuck on a Frontend Mentor challenge?"
                description="The best place to get help is inside Frontend Mentor's Discord community. There's a help channel where you can ask questions and seek support from other community members."
            />
        </div>
    </div>
}