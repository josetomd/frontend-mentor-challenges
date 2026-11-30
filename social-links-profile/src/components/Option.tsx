const Option = ({name}: {name: string}) => {
    return <>
        <div className="py-2 rounded-lg bg-grey-700">
            <p className="text-center">{name}</p>
        </div>
    </>
}

export default Option;

