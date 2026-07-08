import RightCard from "./RightCard";

const RightContent = (props) => {
    return (
        <div id='right' className="h-full flex rounded-4xl overflow-x-auto flex-nowrap gap-10 p-6 w-2/3">
            {props.users.map((ele, idx) => (
                <RightCard key={idx} color={ele.color} id={idx} img={ele.img} tag={ele.tag} intro={ele.intro} />
            ))}
        </div>
    )
}

export default RightContent;