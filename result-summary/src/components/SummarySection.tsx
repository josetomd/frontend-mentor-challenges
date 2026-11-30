import SummaryItem from "./SummaryItem";
import reactionIcon from '../../assets/images/icon-reaction.svg'
import memoryIcon from '../../assets/images/icon-memory.svg'
import verbalIcon from '../../assets/images/icon-verbal.svg'
import visualIcon from '../../assets/images/icon-visual.svg'


export default function SummarySection() {
    return <div className="px-4 flex flex-col gap-3 my-4 sm:shadow-2xl sm:my-0 sm:py-4 sm:border-white sm:rounded-2xl">
        <h2 className="font-bold ml-2">Summary</h2>

        <SummaryItem icon={reactionIcon} title="Reaction" value={80} color={"red-light"}/>
        <SummaryItem icon={memoryIcon} title="Memory" value={92} color={"yellow-orangey"} />
        <SummaryItem icon={verbalIcon} title={"Verbal"} value={61} color={"green-teal"}/>
        <SummaryItem icon={visualIcon} title={"Visual"} value={73} color={"blue-cobalt"} />

        <button className="w-full bg-gray-blue text-white p-3 rounded-full font-bold mt-4 cursor-pointer">
            Continue
        </button>
    </div>
} 