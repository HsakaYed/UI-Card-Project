import { RiArrowRightLine } from "@remixicon/react";

const RightCardContent = (props) => {
    return (
        <div className="absolute top-0 left-0 h-full w-full p-10 flex flex-col justify-between">
            <h2 className="bg-white text-xl font-bold rounded-full h-12 w-12 flex justify-center items-center">{parseInt(props.id) + 1}</h2>
            <div>
                <p className="text-shadow-lg text-xl leading-relaxed text-white mb-14">{props.intro}</p>
                <div className="flex justify-between items-center rounded-full">
                    <button style={{ backgroundColor: props.color }} className="text-white font-semibold px-7 py-3 rounded-full">
                        {props.tag}
                    </button>
                    <button className="bg-blue-600 text-white font-semibold p-3 rounded-full">
                        <RiArrowRightLine />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default RightCardContent;