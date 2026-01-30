

export function Card(prop){
    
    return(
        <>
        <div id="card" className="w-[300px] h-[400px] rounded-[3px] bg-amber-50 shadow-2xl">
            <div id="top" className="w-full flex justify-between p-3">
                <span className="bg-green-500 px-3 rounded-2xl text-center text-white text-sm">{prop.status}</span>
                <span>{prop.rate}</span>
            </div>
            <div className="w-full">
                <img src="../public/images/vite.svg" alt="vite svg" className="m-auto w-[100px] h-[100px] border-2 rounded-[50%] shadow-2xl" />
            </div>

            <div>
                <h3 className="text-center font-bold mt-2">{prop.name}</h3>
                <p className="text-neutral-500 text-center text-xs my-2">{prop.role}</p>
                <p className="text-blue-400 text-center text-xs">{prop.team}</p>
            </div>

            <div className="mt-3 flex justify-center px-2 gap-2">
                <span className="px-3  border-2 rounded-2xl border-neutral-300 text-xs text-center">{prop.skills[0]}</span>
                <span className="px-3  border-2 rounded-2xl border-neutral-300 text-xs text-center">{prop.skills[1]}</span>
                <span className="px-3  border-2 rounded-2xl border-neutral-300 text-xs text-center">{prop.skills[2]}</span> 
                <span className="px-1  border-2 rounded-2xl border-neutral-300 text-xs text-center">{prop.skills[3]}</span>
            </div>

            <div className="p-4">
                <p className="text-xs  text-center leading-5">{prop.description}</p>
            </div>

            <div>
                <div className="m-auto w-50 border-2 border-neutral-500"></div>
            </div>

            <div className="flex justify-center items-center m-3">
                <button >VIEW PROFILE</button>
            </div>

        </div>
         
         
        
        </>
    )
}