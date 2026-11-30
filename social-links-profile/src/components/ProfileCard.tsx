import profileImg from "../../assets/images/avatar-jessica.jpeg"

const ProfileCard = () => {
    return <header className="flex flex-1 flex-col justify-center items-center gap-2 pt-5">
            <img src={profileImg} className="size-20 rounded-full" />
            <h2 className="font-medium text-3xl">Jessica Randall</h2>
            <p className="text-green">London, United Kingdom</p>

            <p className="text-gray-400 text-sm mt-4">"Front-end developer and avid reader.</p>
        </header>
    
}

export default ProfileCard;