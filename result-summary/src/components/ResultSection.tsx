export default function ResultSection() {
    return <div className="flex flex-col items-center gap-5 bg-linear-to-b from-blue-slate to-blue-royal rounded-b-4xl sm:rounded-2xl text-white py-4 px-8">
        <h2 className="text-gray-300 text-sm">Your result</h2>
        <div className="flex flex-col items-center bg-linear-to-b from-blue-royal to-blue-slate px-5 py-4 sm:p-12 rounded-full">
            <span className="font-bold text-5xl">76</span>
            <span className="text-gray-300 text-xs" >of 100</span>
        </div>
        <div className="text-center">
            <h3 className="font-bold mb-2">Great</h3>
            <p className="text-xs text-gray-300">You scored higher than 65% of the people who have been taken these tests.</p>
        </div>
    </div>
}